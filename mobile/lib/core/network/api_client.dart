import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import 'package:rlyfe/core/network/auth_interceptor.dart';
import 'package:rlyfe/core/storage/token_store.dart';

/// Adds the client identification headers the server uses for the
/// min-version gate and the app (vs legacy web) token mode.
class ClientHeadersInterceptor extends Interceptor {
  ClientHeadersInterceptor({required this.appVersion, String? platform})
    : platform = platform ?? platformName(defaultTargetPlatform);

  final String appVersion;
  final String platform;

  static String platformName(TargetPlatform p) => switch (p) {
    TargetPlatform.iOS => 'ios',
    TargetPlatform.android => 'android',
    _ => p.name,
  };

  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    options.headers.addAll({
      'X-Client': 'app',
      'X-App-Version': appVersion,
      'X-Platform': platform,
    });
    handler.next(options);
  }
}

/// Builds the app's API client.
///
/// [adapter] is the mock adapter in `API_MODE=mock` (or a test adapter);
/// null means the default network adapter.
Dio buildApiClient({
  required String baseUrl,
  required String appVersion,
  required TokenStore tokenStore,
  required Future<void> Function() onSessionExpired,
  HttpClientAdapter? adapter,
  String? platform,
}) {
  BaseOptions options() => BaseOptions(
    baseUrl: baseUrl,
    connectTimeout: const Duration(seconds: 10),
    receiveTimeout: const Duration(seconds: 20),
    contentType: Headers.jsonContentType,
  );
  final headers = ClientHeadersInterceptor(appVersion: appVersion, platform: platform);

  // Separate client for refresh so it never re-enters the auth interceptor.
  final refreshDio = Dio(options())..interceptors.add(headers);
  if (adapter != null) refreshDio.httpClientAdapter = adapter;

  final dio = Dio(options());
  if (adapter != null) dio.httpClientAdapter = adapter;
  dio.interceptors.addAll([
    headers,
    AuthInterceptor(
      tokenStore: tokenStore,
      retryClient: dio,
      onSessionExpired: onSessionExpired,
      refresher: (refreshToken) async {
        final res = await refreshDio.post<Map<String, dynamic>>(
          '/auth/refresh',
          data: {'refreshToken': refreshToken},
        );
        final data = res.data!;
        return AuthTokens(
          accessToken: data['accessToken'] as String,
          refreshToken: data['refreshToken'] as String,
        );
      },
    ),
    ErrorMappingInterceptor(),
  ]);
  // No LogInterceptor: request/response logging could leak tokens or PII.
  return dio;
}
