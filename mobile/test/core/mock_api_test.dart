import 'package:dio/dio.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:rlyfe/core/network/api_client.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/storage/token_store.dart';
import 'package:rlyfe/features/auth/data/auth_repository.dart';
import 'package:rlyfe/features/certificates/data/certificates_repository.dart';
import 'package:rlyfe/features/history/data/history_repository.dart';
import 'package:rlyfe/features/profile/data/profile_repository.dart';
import 'package:rlyfe/features/profile/domain/profile_update.dart';
import 'package:rlyfe/features/requests/data/requests_repository.dart';
import 'package:rlyfe/features/requests/domain/blood_request.dart';
import 'package:rlyfe/features/responses/data/responses_repository.dart';
import 'package:rlyfe/features/settings/data/settings_repository.dart';

import '../helpers.dart';

/// Every repository against the mock API (same fixtures as the app).
void main() {
  late InMemoryTokenStore store;
  late Dio dio;
  late int expired;

  setUp(() async {
    store = InMemoryTokenStore();
    expired = 0;
    dio = buildApiClient(
      baseUrl: 'https://mock/api',
      appVersion: '0.1.0',
      platform: 'ios',
      tokenStore: store,
      adapter: fixtureAdapter(),
      onSessionExpired: () async {
        expired++;
        await store.clear();
      },
    );
    await AuthRepository(dio, store).login(email: 'a@rajagiri.edu', password: 'password');
  });

  test('login stores tokens; wrong password is INVALID_CREDENTIALS', () async {
    expect((await store.read())!.accessToken, startsWith('mock-access-'));
    await expectLater(
      AuthRepository(dio, store).login(email: 'a@rajagiri.edu', password: 'x'),
      throwsA(isA<ApiException>().having((e) => e.code, 'code', 'INVALID_CREDENTIALS')),
    );
  });

  test('non-Rajagiri email is rejected', () async {
    await expectLater(
      AuthRepository(dio, store).login(email: 'a@gmail.com', password: 'password'),
      throwsA(isA<ApiException>().having((e) => e.statusCode, 'status', 401)),
    );
  });

  test('requests list and detail parse my_state', () async {
    final repo = RequestsRepository(dio);
    final list = await repo.list();
    expect(list, hasLength(4));
    expect(list.first.myState!.code, MyStateCode.canRespond);
    final d = await repo.detail(102);
    expect(d.myResponse!.status, 'committed');
    expect(d.googleMapsLink, isNotNull);
    await expectLater(
      repo.detail(999),
      throwsA(isA<ApiException>().having((e) => e.kind, 'kind', ApiErrorKind.notFound)),
    );
  });

  test('respond: success, 409 and 422 with codes', () async {
    final repo = RequestsRepository(dio);
    expect((await repo.respond(101, message: 'On my way')).status, 'committed');
    await expectLater(
      repo.respond(102, message: ''),
      throwsA(isA<ApiException>().having((e) => e.code, 'code', 'ALREADY_RESPONDED')),
    );
    await expectLater(
      repo.respond(103, message: ''),
      throwsA(isA<ApiException>().having((e) => e.kind, 'kind', ApiErrorKind.conflict)),
    );
    await expectLater(
      repo.respond(104, message: ''),
      throwsA(
        isA<ApiException>()
            .having((e) => e.statusCode, 'status', 422)
            .having((e) => e.code, 'code', 'NOT_ELIGIBLE_COOLDOWN'),
      ),
    );
  });

  test('cancel', () async {
    final repo = RequestsRepository(dio);
    expect((await repo.cancel(102)).status, 'cancelled');
    await expectLater(repo.cancel(101), throwsA(isA<ApiException>()));
  });

  test('me endpoints', () async {
    expect(await ResponsesRepository(dio).mine(), hasLength(2));
    final h = await HistoryRepository(dio).fetch();
    expect(h.summary.approvedCount, 3);
    expect(h.items.first.source, 'camp');
    final prefs = await SettingsRepository(dio).fetch();
    expect(prefs.quietStart, '22:00');
    expect((await SettingsRepository(dio).update(prefs.copyWith(pushEnabled: false))).pushEnabled, isFalse);
    await expectLater(
      SettingsRepository(dio).update(prefs.copyWith(quietStart: '10pm')),
      throwsA(isA<ApiException>().having((e) => e.code, 'code', 'VALIDATION_ERROR')),
    );
    final me = await ProfileRepository(dio).me();
    expect(me.email, endsWith('@rajagiri.edu'));
    expect((await ProfileRepository(dio).update(const ProfileUpdate(phone: '1'))).id, 42);
  });

  test('certificates: list, file download, CERT_NOT_ISSUED, foreign id', () async {
    final repo = CertificatesRepository(dio);
    final certs = await repo.list();
    expect(certs.map((c) => c.id), containsAll(['don_12', 'rr_7', 'don_15']));
    final bytes = await repo.download('don_12');
    expect(String.fromCharCodes(bytes.take(5)), '%PDF-');
    await expectLater(
      repo.download('don_15'),
      throwsA(
        isA<ApiException>()
            .having((e) => e.statusCode, 'status', 404)
            .having((e) => e.code, 'code', 'CERT_NOT_ISSUED'),
      ),
    );
    await expectLater(
      repo.download('don_999'),
      throwsA(isA<ApiException>().having((e) => e.code, 'code', 'NOT_FOUND')),
    );
  });

  test('expired access token refreshes transparently', () async {
    await store.write(const AuthTokens(accessToken: 'expired', refreshToken: 'mock-refresh-1'));
    expect(await HistoryRepository(dio).fetch(), isNotNull);
    expect((await store.read())!.accessToken, isNot('expired'));
  });

  test('revoked refresh token ends the session', () async {
    await store.write(const AuthTokens(accessToken: 'expired', refreshToken: 'mock-refresh-revoked'));
    await expectLater(
      HistoryRepository(dio).fetch(),
      throwsA(isA<ApiException>().having((e) => e.kind, 'kind', ApiErrorKind.unauthorized)),
    );
    expect(expired, 1);
    expect(await store.read(), isNull);
  });

  test('logout', () async {
    await AuthRepository(dio, store).logout();
  });
}
