import 'dart:typed_data';

import 'package:dio/dio.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/certificates/domain/certificate.dart';

part 'certificates_repository.g.dart';

class CertificatesRepository {
  CertificatesRepository(this._dio);

  final Dio _dio;

  Future<List<Certificate>> list() => guardApi(() async {
    final res = await _dio.get<List<dynamic>>('/me/certificates');
    return res.data!
        .map((e) => Certificate.fromJson(e as Map<String, dynamic>))
        .toList();
  });

  /// Downloads through the authenticated stream endpoint only (never a
  /// public URL). Throws [ApiException] with code `CERT_NOT_ISSUED` for
  /// pending camp certificates.
  Future<Uint8List> download(String id) => guardApi(() async {
    final res = await _dio.get<List<int>>(
      '/me/certificates/${Uri.encodeComponent(id)}/file',
      options: Options(responseType: ResponseType.bytes),
    );
    return Uint8List.fromList(res.data!);
  });
}

@Riverpod(keepAlive: true)
CertificatesRepository certificatesRepository(Ref ref) =>
    CertificatesRepository(ref.watch(apiClientProvider));
