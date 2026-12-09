import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:dio/dio.dart';

/// Loads a fixture file by name (e.g. `requests_list.json`).
typedef FixtureLoader = Future<String> Function(String name);

/// A canned response.
class MockResponse {
  const MockResponse(this.status, {this.fixture, this.body, this.bytes, this.headers});

  final int status;

  /// Fixture file under `assets/mock/`.
  final String? fixture;

  /// Inline JSON body (used for small error bodies).
  final Object? body;

  /// Raw bytes (certificate files).
  final List<int>? bytes;

  final Map<String, List<String>>? headers;
}

/// Serves the `backend-gap` §1 contract from JSON fixtures so the app runs
/// with `API_MODE=mock` and tests reuse the same data.
///
/// Mock credentials: any `@rajagiri.edu` email with password `password`.
/// Mock tokens: access `mock-access-<n>`, refresh `mock-refresh-<n>`;
/// refresh token `mock-refresh-revoked` is rejected (session revoked).
class MockApiAdapter implements HttpClientAdapter {
  MockApiAdapter({required this._loader, this.latency = Duration.zero});

  final FixtureLoader _loader;
  final Duration latency;
  int _tokenGeneration = 1;

  /// Access tokens the mock treats as expired (to exercise refresh).
  final Set<String> expiredAccessTokens = {};

  static const _unauth = MockResponse(
    401,
    body: {'code': 'UNAUTHORIZED', 'message': 'Not authorized, token failed'},
  );

  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? requestStream,
    Future<void>? cancelFuture,
  ) async {
    if (latency > Duration.zero) await Future<void>.delayed(latency);
    final body = await _readBody(requestStream);
    final mock = route(options.method, options.uri.path, body, options.headers);
    return await _toResponseBody(mock);
  }

  /// Pure routing table; public for tests.
  MockResponse route(
    String method,
    String fullPath,
    Map<String, Object?> body,
    Map<String, dynamic> headers,
  ) {
    final path = fullPath.replaceFirst(RegExp('^.*?/api'), '');
    final m = method.toUpperCase();

    // ---- public auth endpoints
    if (m == 'POST' && path == '/auth/login') {
      final email = (body['email'] as String? ?? '').toLowerCase();
      if (!email.endsWith('@rajagiri.edu') || body['password'] != 'password') {
        return const MockResponse(
          401,
          body: {'code': 'INVALID_CREDENTIALS', 'message': 'Invalid email or password'},
        );
      }
      return MockResponse(200, body: _loginBody());
    }
    if (m == 'POST' && path == '/auth/refresh') {
      final rt = body['refreshToken'] as String?;
      if (rt == null || !rt.startsWith('mock-refresh-') || rt == 'mock-refresh-revoked') {
        return const MockResponse(
          401,
          body: {'code': 'REFRESH_REVOKED', 'message': 'Session expired'},
        );
      }
      _tokenGeneration++;
      return MockResponse(200, body: _tokens());
    }

    // ---- everything else needs a valid bearer token
    final auth = headers['Authorization'] ?? headers['authorization'];
    final token = auth is String && auth.startsWith('Bearer ') ? auth.substring(7) : null;
    if (token == null || !token.startsWith('mock-access-') || expiredAccessTokens.contains(token)) {
      return _unauth;
    }

    if (m == 'POST' && path == '/auth/logout') return const MockResponse(204);

    final reqDetail = RegExp(r'^/requests/(\d+)$').firstMatch(path);
    final respond = RegExp(r'^/requests/(\d+)/respond$').firstMatch(path);
    final cancel = RegExp(r'^/requests/(\d+)/response/cancel$').firstMatch(path);
    final certFile = RegExp(r'^/me/certificates/([a-z]+_\d+)/file$').firstMatch(path);

    if (m == 'GET' && (path == '/requests' || path == '/me/requests')) {
      return const MockResponse(200, fixture: 'requests_list.json');
    }
    if (m == 'GET' && reqDetail != null) {
      final id = reqDetail.group(1);
      return switch (id) {
        '101' || '102' || '103' || '104' => MockResponse(200, fixture: 'request_detail_$id.json'),
        _ => const MockResponse(404, body: {'code': 'NOT_FOUND', 'message': 'Request not found'}),
      };
    }
    if (m == 'POST' && respond != null) {
      if (body['confirm'] != true) {
        return const MockResponse(
          422,
          body: {'code': 'CONFIRM_REQUIRED', 'message': 'Please confirm before responding'},
        );
      }
      return switch (respond.group(1)) {
        '101' => const MockResponse(201, fixture: 'respond_success.json'),
        '102' => const MockResponse(
          409,
          body: {'code': 'ALREADY_RESPONDED', 'message': 'You have already responded to this request'},
        ),
        '103' => const MockResponse(
          409,
          body: {'code': 'REQUEST_FULL', 'message': 'This request already has enough volunteers'},
        ),
        '104' => const MockResponse(
          422,
          body: {'code': 'NOT_ELIGIBLE_COOLDOWN', 'message': 'You can donate again after your cooldown ends'},
        ),
        _ => const MockResponse(404, body: {'code': 'NOT_FOUND', 'message': 'Request not found'}),
      };
    }
    if (m == 'POST' && cancel != null) {
      return cancel.group(1) == '102'
          ? const MockResponse(200, fixture: 'cancel_success.json')
          : const MockResponse(
              409,
              body: {'code': 'NO_ACTIVE_RESPONSE', 'message': 'No active response to cancel'},
            );
    }
    if (m == 'GET' && path == '/me/responses') {
      return const MockResponse(200, fixture: 'me_responses.json');
    }
    if (m == 'GET' && path == '/me/history') {
      return const MockResponse(200, fixture: 'me_history.json');
    }
    if (m == 'GET' && path == '/me/certificates') {
      return const MockResponse(200, fixture: 'me_certificates.json');
    }
    if (m == 'GET' && certFile != null) {
      return switch (certFile.group(1)) {
        'don_12' || 'rr_7' => MockResponse(
          200,
          bytes: utf8.encode('%PDF-1.4\n% RLyfe mock certificate\n%%EOF\n'),
          headers: {
            'content-type': ['application/pdf'],
            'cache-control': ['private, no-store'],
            'content-disposition': ['attachment; filename="certificate.pdf"'],
          },
        ),
        'don_15' => const MockResponse(
          404,
          body: {'code': 'CERT_NOT_ISSUED', 'message': 'Camp donation — e-certificate pending'},
        ),
        // Other users' ids look like "not found" (no existence leak).
        _ => const MockResponse(404, body: {'code': 'NOT_FOUND', 'message': 'Certificate not found'}),
      };
    }
    if (path == '/me/notification-preferences') {
      if (m == 'GET') return const MockResponse(200, fixture: 'notification_preferences.json');
      if (m == 'PUT') {
        final qs = body['quiet_start'];
        if (qs is String && !RegExp(r'^\d{2}:\d{2}$').hasMatch(qs)) {
          return const MockResponse(
            422,
            body: {'code': 'VALIDATION_ERROR', 'message': 'quiet_start must be HH:mm'},
          );
        }
        return MockResponse(200, body: body);
      }
    }
    if (path == '/users/me') {
      if (m == 'GET') return const MockResponse(200, fixture: 'users_me.json');
      if (m == 'PUT') {
        const locked = {'last_donation_date', 'badges', 'role', 'email'};
        if (body.keys.any(locked.contains)) {
          return const MockResponse(
            422,
            body: {'code': 'FIELD_NOT_EDITABLE', 'message': 'That field cannot be changed'},
          );
        }
        return const MockResponse(200, fixture: 'users_me.json');
      }
    }
    return const MockResponse(404, body: {'code': 'NOT_FOUND', 'message': 'Not found'});
  }

  Map<String, Object?> _tokens() => {
    'accessToken': 'mock-access-$_tokenGeneration',
    'refreshToken': 'mock-refresh-$_tokenGeneration',
  };

  Map<String, Object?> _loginBody() => {
    ..._tokens(),
    'token': 'mock-access-$_tokenGeneration',
    'user': {
      'id': 42,
      'name': 'Demo Donor',
      'email': 'demo.donor@rajagiri.edu',
      'role': 'user',
      'blood_group': 'O+',
    },
  };

  Future<Map<String, Object?>> _readBody(Stream<Uint8List>? stream) async {
    if (stream == null) return const {};
    final bytes = await stream.fold<List<int>>(<int>[], (a, b) => a..addAll(b));
    if (bytes.isEmpty) return const {};
    final decoded = jsonDecode(utf8.decode(bytes));
    return decoded is Map<String, Object?> ? decoded : const {};
  }

  Future<ResponseBody> _toResponseBody(MockResponse r) async {
    if (r.bytes != null) {
      return ResponseBody.fromBytes(r.bytes!, r.status, headers: r.headers ?? const {});
    }
    String? text;
    if (r.fixture != null) {
      text = await _loader(r.fixture!);
    } else if (r.body != null) {
      text = jsonEncode(r.body);
    }
    return ResponseBody.fromString(
      text ?? '',
      r.status,
      headers: {
        if (text != null) Headers.contentTypeHeader: [Headers.jsonContentType],
        ...?r.headers,
      },
    );
  }

  @override
  void close({bool force = false}) {}
}
