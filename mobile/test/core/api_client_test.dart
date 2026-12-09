import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:dio/dio.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:rlyfe/core/network/api_client.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/storage/token_store.dart';

/// Scriptable adapter: access token `good-N` is valid only for the current
/// generation; refresh can be made slow or failing.
class FakeServer implements HttpClientAdapter {
  int generation = 1;
  int refreshCalls = 0;
  int protectedCalls = 0;
  bool refreshFails = false;
  bool refreshNetworkError = false;
  Duration refreshDelay = const Duration(milliseconds: 30);
  final seenHeaders = <Map<String, dynamic>>[];

  @override
  Future<ResponseBody> fetch(
    RequestOptions o,
    Stream<Uint8List>? requestStream,
    Future<void>? cancelFuture,
  ) async {
    seenHeaders.add(Map.of(o.headers));
    if (o.path.endsWith('/auth/refresh')) {
      refreshCalls++;
      await Future<void>.delayed(refreshDelay);
      if (refreshNetworkError) {
        throw DioException.connectionError(requestOptions: o, reason: 'offline');
      }
      if (refreshFails) {
        return _json(401, {'code': 'REFRESH_REVOKED', 'message': 'Session expired'});
      }
      generation++;
      return _json(200, {'accessToken': 'good-$generation', 'refreshToken': 'r-$generation'});
    }
    protectedCalls++;
    if (o.path.endsWith('/legacy-error')) return _json(400, {'message': 'Bad input'});
    if (o.path.endsWith('/coded-error')) {
      return _json(409, {'code': 'ALREADY_RESPONDED', 'message': 'Already responded'});
    }
    if (o.path.endsWith('/always-401')) return _json(401, {'message': 'nope'});
    if (o.headers['Authorization'] != 'Bearer good-$generation') {
      return _json(401, {'message': 'Not authorized, token failed'});
    }
    return _json(200, {'ok': true});
  }

  ResponseBody _json(int status, Object body) => ResponseBody.fromString(
    jsonEncode(body),
    status,
    headers: {Headers.contentTypeHeader: [Headers.jsonContentType]},
  );

  @override
  void close({bool force = false}) {}
}

void main() {
  late FakeServer server;
  late InMemoryTokenStore store;
  late int expiredCalls;
  late Dio dio;

  setUp(() {
    server = FakeServer();
    store = InMemoryTokenStore(
      const AuthTokens(accessToken: 'stale', refreshToken: 'r-1'),
    );
    expiredCalls = 0;
    dio = buildApiClient(
      baseUrl: 'https://api.test/api',
      appVersion: '1.2.3',
      platform: 'android',
      tokenStore: store,
      adapter: server,
      onSessionExpired: () async {
        expiredCalls++;
        await store.clear();
      },
    );
  });

  group('refresh on 401', () {
    test('parallel 401s trigger exactly one refresh, each retried once', () async {
      final results = await Future.wait(
        List.generate(5, (i) => dio.get<Map<String, dynamic>>('/me/item$i')),
      );
      expect(results.map((r) => r.statusCode), everyElement(200));
      expect(server.refreshCalls, 1);
      expect(server.protectedCalls, 10); // 5 originals + 5 retries
      expect((await store.read())!.accessToken, 'good-2');
      expect(expiredCalls, 0);
    });

    test('retries at most once when the retry also 401s', () async {
      await expectLater(
        dio.get<void>('/always-401'),
        throwsA(
          isA<DioException>().having(
            (e) => (e.error! as ApiException).kind,
            'kind',
            ApiErrorKind.unauthorized,
          ),
        ),
      );
      expect(server.refreshCalls, 1);
      expect(server.protectedCalls, 2);
    });

    test('refresh failure logs out once and surfaces 401', () async {
      server.refreshFails = true;
      final calls = List.generate(3, (i) => dio.get<void>('/me/x$i'));
      for (final c in calls) {
        await expectLater(c, throwsA(isA<DioException>()));
      }
      expect(server.refreshCalls, 1);
      expect(expiredCalls, 1);
      expect(await store.read(), isNull);
    });

    test('network error during refresh keeps the session', () async {
      server.refreshNetworkError = true;
      await expectLater(dio.get<void>('/me/x'), throwsA(isA<DioException>()));
      expect(expiredCalls, 0);
      expect(await store.read(), isNotNull);
    });

    test('a new refresh can start after the previous one finished', () async {
      await dio.get<void>('/me/a');
      server.generation++; // server-side expiry of good-2
      await dio.get<void>('/me/b');
      expect(server.refreshCalls, 2);
    });
  });

  group('error mapping', () {
    test('reads {code, message}', () async {
      try {
        await dio.get<void>('/coded-error');
        fail('expected error');
      } on DioException catch (e) {
        final err = e.error! as ApiException;
        expect(err.kind, ApiErrorKind.conflict);
        expect(err.code, 'ALREADY_RESPONDED');
        expect(err.message, 'Already responded');
      }
    });

    test('falls back to {message} only (today\'s backend)', () async {
      await expectLater(
        guardApi(() => dio.get<void>('/legacy-error')),
        throwsA(
          isA<ApiException>()
              .having((e) => e.kind, 'kind', ApiErrorKind.validation)
              .having((e) => e.code, 'code', isNull)
              .having((e) => e.message, 'message', 'Bad input'),
        ),
      );
    });

    test('status → kind table', () {
      expect(ApiException.kindForStatus(404), ApiErrorKind.notFound);
      expect(ApiException.kindForStatus(422), ApiErrorKind.validation);
      expect(ApiException.kindForStatus(429), ApiErrorKind.rateLimited);
      expect(ApiException.kindForStatus(503), ApiErrorKind.server);
    });

    test('toString carries no message, url or token', () {
      const e = ApiException(
        kind: ApiErrorKind.notFound,
        statusCode: 404,
        code: 'CERT_NOT_ISSUED',
        message: 'patient name here',
      );
      expect(e.toString(), isNot(contains('patient')));
    });

    test('JSON error body delivered as bytes is decoded', () {
      final e = ApiException.fromResponse(
        404,
        utf8.encode('{"code":"CERT_NOT_ISSUED","message":"pending"}'),
      );
      expect(e.code, 'CERT_NOT_ISSUED');
      expect(e.message, 'pending');
    });

    test('connection error → network', () {
      final e = ApiException.fromDio(
        DioException.connectionError(
          requestOptions: RequestOptions(),
          reason: 'x',
        ),
      );
      expect(e.kind, ApiErrorKind.network);
    });
  });

  test('sends client headers and bearer token', () async {
    await store.write(const AuthTokens(accessToken: 'good-1', refreshToken: 'r-1'));
    await dio.get<void>('/me/x');
    final h = server.seenHeaders.last;
    expect(h['X-Client'], 'app');
    expect(h['X-App-Version'], '1.2.3');
    expect(h['X-Platform'], 'android');
    expect(h['Authorization'], 'Bearer good-1');
  });
}
