import 'package:freezed_annotation/freezed_annotation.dart';

part 'notification_preferences.freezed.dart';
part 'notification_preferences.g.dart';

/// `GET/PUT /me/notification-preferences`. Times are `HH:mm` in [tz].
@freezed
abstract class NotificationPreferences with _$NotificationPreferences {
  const factory NotificationPreferences({
    @JsonKey(name: 'push_enabled') @Default(true) bool pushEnabled,
    @JsonKey(name: 'quiet_start') @Default('22:00') String quietStart,
    @JsonKey(name: 'quiet_end') @Default('07:00') String quietEnd,
    @Default('Asia/Kolkata') String tz,
    @JsonKey(name: 'unavailable_until') String? unavailableUntil,
    @JsonKey(name: 'critical_bypass_ok') @Default(false) bool criticalBypassOk,
  }) = _NotificationPreferences;

  factory NotificationPreferences.fromJson(Map<String, dynamic> json) =>
      _$NotificationPreferencesFromJson(json);
}
