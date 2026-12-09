// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'notification_preferences.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_NotificationPreferences _$NotificationPreferencesFromJson(
  Map<String, dynamic> json,
) => _NotificationPreferences(
  pushEnabled: json['push_enabled'] as bool? ?? true,
  quietStart: json['quiet_start'] as String? ?? '22:00',
  quietEnd: json['quiet_end'] as String? ?? '07:00',
  tz: json['tz'] as String? ?? 'Asia/Kolkata',
  unavailableUntil: json['unavailable_until'] as String?,
  criticalBypassOk: json['critical_bypass_ok'] as bool? ?? false,
);

Map<String, dynamic> _$NotificationPreferencesToJson(
  _NotificationPreferences instance,
) => <String, dynamic>{
  'push_enabled': instance.pushEnabled,
  'quiet_start': instance.quietStart,
  'quiet_end': instance.quietEnd,
  'tz': instance.tz,
  'unavailable_until': instance.unavailableUntil,
  'critical_bypass_ok': instance.criticalBypassOk,
};
