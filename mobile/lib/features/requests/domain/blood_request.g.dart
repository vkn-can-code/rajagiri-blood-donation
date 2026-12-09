// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'blood_request.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_MyState _$MyStateFromJson(Map<String, dynamic> json) => _MyState(
  code: $enumDecode(
    _$MyStateCodeEnumMap,
    json['code'],
    unknownValue: MyStateCode.unknown,
  ),
  reason: json['reason'] as String?,
  eligibleOn: json['eligible_on'] as String?,
);

Map<String, dynamic> _$MyStateToJson(_MyState instance) => <String, dynamic>{
  'code': _$MyStateCodeEnumMap[instance.code]!,
  'reason': instance.reason,
  'eligible_on': instance.eligibleOn,
};

const _$MyStateCodeEnumMap = {
  MyStateCode.canRespond: 'can_respond',
  MyStateCode.responded: 'responded',
  MyStateCode.notEligible: 'not_eligible',
  MyStateCode.closed: 'closed',
  MyStateCode.full: 'full',
  MyStateCode.unknown: 'unknown',
};

_MyResponseRef _$MyResponseRefFromJson(Map<String, dynamic> json) =>
    _MyResponseRef(
      id: (json['id'] as num).toInt(),
      status: json['status'] as String,
      createdAt: json['created_at'] == null
          ? null
          : DateTime.parse(json['created_at'] as String),
    );

Map<String, dynamic> _$MyResponseRefToJson(_MyResponseRef instance) =>
    <String, dynamic>{
      'id': instance.id,
      'status': instance.status,
      'created_at': instance.createdAt?.toIso8601String(),
    };

_BloodRequest _$BloodRequestFromJson(Map<String, dynamic> json) =>
    _BloodRequest(
      id: (json['id'] as num).toInt(),
      hospital: json['hospital'] as String,
      group: json['group'] as String,
      units: (json['units'] as num).toInt(),
      committed: (json['committed'] as num?)?.toInt() ?? 0,
      urgency: json['urgency'] as String? ?? 'normal',
      requiredDate: json['required_date'] == null
          ? null
          : DateTime.parse(json['required_date'] as String),
      status: json['status'] as String? ?? 'open',
      myState: json['my_state'] == null
          ? null
          : MyState.fromJson(json['my_state'] as Map<String, dynamic>),
      googleMapsLink: json['google_maps_link'] as String?,
      myResponse: json['my_response'] == null
          ? null
          : MyResponseRef.fromJson(json['my_response'] as Map<String, dynamic>),
    );

Map<String, dynamic> _$BloodRequestToJson(_BloodRequest instance) =>
    <String, dynamic>{
      'id': instance.id,
      'hospital': instance.hospital,
      'group': instance.group,
      'units': instance.units,
      'committed': instance.committed,
      'urgency': instance.urgency,
      'required_date': instance.requiredDate?.toIso8601String(),
      'status': instance.status,
      'my_state': instance.myState,
      'google_maps_link': instance.googleMapsLink,
      'my_response': instance.myResponse,
    };
