// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'certificate.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_Certificate _$CertificateFromJson(Map<String, dynamic> json) => _Certificate(
  id: json['id'] as String,
  type: json['type'] as String,
  title: json['title'] as String,
  date: json['date'] as String,
  verified: json['verified'] as bool? ?? false,
  mime: json['mime'] as String?,
  size: (json['size'] as num?)?.toInt(),
);

Map<String, dynamic> _$CertificateToJson(_Certificate instance) =>
    <String, dynamic>{
      'id': instance.id,
      'type': instance.type,
      'title': instance.title,
      'date': instance.date,
      'verified': instance.verified,
      'mime': instance.mime,
      'size': instance.size,
    };
