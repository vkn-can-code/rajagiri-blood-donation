import 'package:freezed_annotation/freezed_annotation.dart';

part 'certificate.freezed.dart';
part 'certificate.g.dart';

/// Item of `GET /me/certificates`. Ids are prefixed (`don_12`, `rr_7`).
/// `mime`/`size` are null while a camp e-certificate is pending.
@freezed
abstract class Certificate with _$Certificate {
  const factory Certificate({
    required String id,
    required String type,
    required String title,
    required String date,
    @Default(false) bool verified,
    String? mime,
    int? size,
  }) = _Certificate;

  factory Certificate.fromJson(Map<String, dynamic> json) =>
      _$CertificateFromJson(json);
}
