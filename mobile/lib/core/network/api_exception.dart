import 'dart:convert';

import 'package:dio/dio.dart';

/// Broad error category the UI can switch on.
enum ApiErrorKind {
  network,
  timeout,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  validation,
  rateLimited,
  server,
  cancelled,
  unknown,
}

/// Typed API error. Reads the `{code, message}` body from the contract and
/// falls back to `{message}` only (what today's backend returns).
///
/// [toString] never includes the request URL, body or headers, so it is safe
/// to log (no PII, no tokens).
class ApiException implements Exception {
  const ApiException({
    required this.kind,
    this.statusCode,
    this.code,
    this.message,
  });

  factory ApiException.fromDio(DioException e) {
    switch (e.type) {
      case DioExceptionType.connectionTimeout:
      case DioExceptionType.sendTimeout:
      case DioExceptionType.receiveTimeout:
      case DioExceptionType.transformTimeout:
        return const ApiException(kind: ApiErrorKind.timeout);
      case DioExceptionType.connectionError:
        return const ApiException(kind: ApiErrorKind.network);
      case DioExceptionType.cancel:
        return const ApiException(kind: ApiErrorKind.cancelled);
      case DioExceptionType.badCertificate:
        return const ApiException(kind: ApiErrorKind.network);
      case DioExceptionType.badResponse:
      case DioExceptionType.unknown:
        final err = e.error;
        if (err is ApiException) return err;
        final res = e.response;
        if (res == null) return const ApiException(kind: ApiErrorKind.network);
        return ApiException.fromResponse(res.statusCode, res.data);
    }
  }

  factory ApiException.fromResponse(int? status, Object? body) {
    // Byte responses (certificate stream) carry JSON error bodies as bytes;
    // plain-text responses may carry them as a string.
    var data = body;
    if (data is List<int>) data = utf8.decode(data, allowMalformed: true);
    if (data is String && data.trimLeft().startsWith('{')) {
      try {
        data = jsonDecode(data);
      } on FormatException {
        // keep as text
      }
    }
    String? code;
    String? message;
    if (data is Map) {
      final c = data['code'];
      final m = data['message'] ?? data['error'];
      if (c is String && c.isNotEmpty) code = c;
      if (m is String && m.isNotEmpty) message = m;
    } else if (data is String && data.isNotEmpty && data.length < 300) {
      message = data;
    }
    return ApiException(
      kind: kindForStatus(status),
      statusCode: status,
      code: code,
      message: message,
    );
  }

  static ApiErrorKind kindForStatus(int? status) => switch (status) {
    401 => ApiErrorKind.unauthorized,
    403 => ApiErrorKind.forbidden,
    404 || 410 => ApiErrorKind.notFound,
    409 => ApiErrorKind.conflict,
    400 || 422 => ApiErrorKind.validation,
    429 => ApiErrorKind.rateLimited,
    final int s when s >= 500 => ApiErrorKind.server,
    _ => ApiErrorKind.unknown,
  };

  final ApiErrorKind kind;
  final int? statusCode;

  /// Machine-readable reason, e.g. `CERT_NOT_ISSUED`, `ALREADY_RESPONDED`.
  final String? code;

  /// Server-provided human message (may be shown to the user).
  final String? message;

  @override
  String toString() =>
      'ApiException(${kind.name}, status: $statusCode, code: $code)';
}

/// Runs [call] and rethrows any [DioException] as an [ApiException].
Future<T> guardApi<T>(Future<T> Function() call) async {
  try {
    return await call();
  } on DioException catch (e) {
    throw ApiException.fromDio(e);
  }
}
