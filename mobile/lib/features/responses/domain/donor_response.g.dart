// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'donor_response.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_RequestSummary _$RequestSummaryFromJson(Map<String, dynamic> json) =>
    _RequestSummary(
      id: (json['id'] as num).toInt(),
      hospital: json['hospital'] as String,
      group: json['group'] as String,
      units: (json['units'] as num).toInt(),
      urgency: json['urgency'] as String? ?? 'normal',
      requiredDate: json['required_date'] == null
          ? null
          : DateTime.parse(json['required_date'] as String),
      status: json['status'] as String? ?? 'open',
    );

Map<String, dynamic> _$RequestSummaryToJson(_RequestSummary instance) =>
    <String, dynamic>{
      'id': instance.id,
      'hospital': instance.hospital,
      'group': instance.group,
      'units': instance.units,
      'urgency': instance.urgency,
      'required_date': instance.requiredDate?.toIso8601String(),
      'status': instance.status,
    };

_DonorResponse _$DonorResponseFromJson(Map<String, dynamic> json) =>
    _DonorResponse(
      id: (json['id'] as num).toInt(),
      status: json['status'] as String,
      requestId: (json['request_id'] as num?)?.toInt(),
      request: json['request'] == null
          ? null
          : RequestSummary.fromJson(json['request'] as Map<String, dynamic>),
      lateCancel: json['late_cancel'] as bool?,
      createdAt: json['created_at'] == null
          ? null
          : DateTime.parse(json['created_at'] as String),
      statusChangedAt: json['status_changed_at'] == null
          ? null
          : DateTime.parse(json['status_changed_at'] as String),
    );

Map<String, dynamic> _$DonorResponseToJson(_DonorResponse instance) =>
    <String, dynamic>{
      'id': instance.id,
      'status': instance.status,
      'request_id': instance.requestId,
      'request': instance.request,
      'late_cancel': instance.lateCancel,
      'created_at': instance.createdAt?.toIso8601String(),
      'status_changed_at': instance.statusChangedAt?.toIso8601String(),
    };
