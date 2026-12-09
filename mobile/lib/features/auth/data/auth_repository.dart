import 'package:dio/dio.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/network/auth_interceptor.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/core/storage/token_store.dart';
import 'package:rlyfe/features/auth/domain/app_user.dart';

part 'auth_repository.g.dart';

class AuthRepository {
  AuthRepository(this._dio, this._tokens);

  final Dio _dio;
  final TokenStore _tokens;

  Future<bool> hasSession() async => await _tokens.read() != null;

  /// `POST /auth/login` → stores `{accessToken, refreshToken}` securely.
  Future<AppUser> login({required String email, required String password}) =>
      guardApi(() async {
        final res = await _dio.post<Map<String, dynamic>>(
          '/auth/login',
          data: {'email': email.trim(), 'password': password},
          options: Options(extra: {AuthInterceptor.skipAuthKey: true}),
        );
        final data = res.data!;
        await _tokens.write(
          AuthTokens(
            accessToken: data['accessToken'] as String,
            refreshToken: data['refreshToken'] as String,
          ),
        );
        return AppUser.fromJson(data['user'] as Map<String, dynamic>);
      });

  /// Best-effort server logout; local wipe happens regardless (caller).
  Future<void> logout() async {
    final tokens = await _tokens.read();
    if (tokens == null) return;
    try {
      await _dio.post<void>('/auth/logout', data: {'refreshToken': tokens.refreshToken});
    } on DioException {
      // Offline or already revoked: the local wipe still logs the user out.
    }
  }
}

@Riverpod(keepAlive: true)
AuthRepository authRepository(Ref ref) =>
    AuthRepository(ref.watch(apiClientProvider), ref.watch(tokenStoreProvider));
