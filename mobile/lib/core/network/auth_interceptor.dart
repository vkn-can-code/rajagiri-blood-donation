import 'dart:async';

import 'package:dio/dio.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/storage/token_store.dart';

/// Performs `POST /auth/refresh`. Must use a Dio **without** the auth
/// interceptor.
typedef TokenRefresher = Future<AuthTokens> Function(String refreshToken);

/// Adds the bearer token and handles 401s:
/// - all requests that 401 while a refresh is running wait for that one
///   refresh (single-flight);
/// - each request is retried at most once;
/// - if the refresh fails, the session-expired callback runs (logout + wipe) and the
///   original 401 is returned.
class AuthInterceptor extends Interceptor {
  AuthInterceptor({
    required TokenStore tokenStore,
    required this._refresher,
    required this._retryClient,
    required this._onSessionExpired,
  }) : _store = tokenStore;

  static const skipAuthKey = 'rlyfe.skipAuth';
  static const _retriedKey = 'rlyfe.retried';

  final TokenStore _store;
  final TokenRefresher _refresher;
  final Dio _retryClient;
  final Future<void> Function() _onSessionExpired;

  Completer<AuthTokens?>? _inFlight;

  @override
  Future<void> onRequest(
    RequestOptions options,
    RequestInterceptorHandler handler,
  ) async {
    if (options.extra[skipAuthKey] != true) {
      final tokens = await _store.read();
      if (tokens != null) {
        options.headers['Authorization'] = 'Bearer ${tokens.accessToken}';
      }
    }
    handler.next(options);
  }

  @override
  Future<void> onError(
    DioException err,
    ErrorInterceptorHandler handler,
  ) async {
    final req = err.requestOptions;
    final is401 = err.response?.statusCode == 401;
    if (!is401 || req.extra[skipAuthKey] == true || req.extra[_retriedKey] == true) {
      return handler.next(err);
    }

    final sentAuth = req.headers['Authorization'] as String?;
    final current = await _store.read();
    if (current == null) return handler.next(err);

    AuthTokens? fresh;
    if (sentAuth != null && sentAuth != 'Bearer ${current.accessToken}') {
      // Another request already refreshed while this one was in flight.
      fresh = current;
    } else {
      fresh = await _refreshOnce(current.refreshToken);
    }
    if (fresh == null) return handler.next(err);

    try {
      final retryOptions = req.copyWith(
        headers: {...req.headers, 'Authorization': 'Bearer ${fresh.accessToken}'},
        extra: {...req.extra, _retriedKey: true},
      );
      final response = await _retryClient.fetch<dynamic>(retryOptions);
      handler.resolve(response);
    } on DioException catch (e) {
      handler.next(e);
    }
  }

  Future<AuthTokens?> _refreshOnce(String refreshToken) {
    final running = _inFlight;
    if (running != null) return running.future;
    final completer = _inFlight = Completer<AuthTokens?>();
    unawaited(() async {
      try {
        final tokens = await _refresher(refreshToken);
        await _store.write(tokens);
        completer.complete(tokens);
      } on Object catch (e) {
        // Only network/timeout failures keep the session; anything else
        // (401, revoked family, malformed) ends it.
        final keep = e is DioException &&
            const {ApiErrorKind.network, ApiErrorKind.timeout}
                .contains(ApiException.fromDio(e).kind);
        if (!keep) await _onSessionExpired();
        completer.complete(null);
      } finally {
        _inFlight = null;
      }
    }());
    return completer.future;
  }
}

/// Converts every [DioException] leaving the client into an [ApiException]
/// (available as `DioException.error`), so repositories can rethrow it.
class ErrorMappingInterceptor extends Interceptor {
  @override
  void onError(DioException err, ErrorInterceptorHandler handler) {
    handler.next(err.copyWith(error: ApiException.fromDio(err)));
  }
}
