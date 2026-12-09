// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'app_user.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_AppUser _$AppUserFromJson(Map<String, dynamic> json) => _AppUser(
  id: (json['id'] as num).toInt(),
  name: json['name'] as String,
  email: json['email'] as String,
  role: json['role'] as String? ?? 'user',
  bloodGroup: json['blood_group'] as String?,
  phone: json['phone'] as String?,
  department: json['department'] as String?,
  lastDonationDate: json['last_donation_date'] as String?,
  badges:
      (json['badges'] as List<dynamic>?)?.map((e) => e as String).toList() ??
      const <String>[],
);

Map<String, dynamic> _$AppUserToJson(_AppUser instance) => <String, dynamic>{
  'id': instance.id,
  'name': instance.name,
  'email': instance.email,
  'role': instance.role,
  'blood_group': instance.bloodGroup,
  'phone': instance.phone,
  'department': instance.department,
  'last_donation_date': instance.lastDonationDate,
  'badges': instance.badges,
};
