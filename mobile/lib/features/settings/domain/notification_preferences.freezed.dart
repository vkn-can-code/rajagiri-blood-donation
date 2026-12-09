// GENERATED CODE - DO NOT MODIFY BY HAND
// coverage:ignore-file
// ignore_for_file: type=lint, type=warning, deprecated_member_use, deprecated_member_use_from_same_package
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'notification_preferences.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// dart format off
T _$identity<T>(T value) => value;

/// @nodoc
mixin _$NotificationPreferences {

@JsonKey(name: 'push_enabled') bool get pushEnabled;@JsonKey(name: 'quiet_start') String get quietStart;@JsonKey(name: 'quiet_end') String get quietEnd; String get tz;@JsonKey(name: 'unavailable_until') String? get unavailableUntil;@JsonKey(name: 'critical_bypass_ok') bool get criticalBypassOk;
/// Create a copy of NotificationPreferences
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$NotificationPreferencesCopyWith<NotificationPreferences> get copyWith => _$NotificationPreferencesCopyWithImpl<NotificationPreferences>(this as NotificationPreferences, _$identity);

  /// Serializes this NotificationPreferences to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as NotificationPreferences;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is NotificationPreferences&&(identical(other.pushEnabled, _this.pushEnabled) || other.pushEnabled == _this.pushEnabled)&&(identical(other.quietStart, _this.quietStart) || other.quietStart == _this.quietStart)&&(identical(other.quietEnd, _this.quietEnd) || other.quietEnd == _this.quietEnd)&&(identical(other.tz, _this.tz) || other.tz == _this.tz)&&(identical(other.unavailableUntil, _this.unavailableUntil) || other.unavailableUntil == _this.unavailableUntil)&&(identical(other.criticalBypassOk, _this.criticalBypassOk) || other.criticalBypassOk == _this.criticalBypassOk));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as NotificationPreferences;
  return Object.hash(runtimeType,_this.pushEnabled,_this.quietStart,_this.quietEnd,_this.tz,_this.unavailableUntil,_this.criticalBypassOk);
}

@override
String toString() {
  final _this = this as NotificationPreferences;
  return 'NotificationPreferences(pushEnabled: ${_this.pushEnabled}, quietStart: ${_this.quietStart}, quietEnd: ${_this.quietEnd}, tz: ${_this.tz}, unavailableUntil: ${_this.unavailableUntil}, criticalBypassOk: ${_this.criticalBypassOk})';
}


}

/// @nodoc
abstract mixin class $NotificationPreferencesCopyWith<$Res>  {
  factory $NotificationPreferencesCopyWith(NotificationPreferences value, $Res Function(NotificationPreferences) _then) = _$NotificationPreferencesCopyWithImpl;
@useResult
$Res call({
@JsonKey(name: 'push_enabled') bool pushEnabled,@JsonKey(name: 'quiet_start') String quietStart,@JsonKey(name: 'quiet_end') String quietEnd, String tz,@JsonKey(name: 'unavailable_until') String? unavailableUntil,@JsonKey(name: 'critical_bypass_ok') bool criticalBypassOk
});




}
/// @nodoc
class _$NotificationPreferencesCopyWithImpl<$Res>
    implements $NotificationPreferencesCopyWith<$Res> {
  _$NotificationPreferencesCopyWithImpl(this._self, this._then);

  final NotificationPreferences _self;
  final $Res Function(NotificationPreferences) _then;

/// Create a copy of NotificationPreferences
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? pushEnabled = null,Object? quietStart = null,Object? quietEnd = null,Object? tz = null,Object? unavailableUntil = freezed,Object? criticalBypassOk = null,}) {
  return _then(NotificationPreferences(
pushEnabled: null == pushEnabled ? _self.pushEnabled : pushEnabled // ignore: cast_nullable_to_non_nullable
as bool,quietStart: null == quietStart ? _self.quietStart : quietStart // ignore: cast_nullable_to_non_nullable
as String,quietEnd: null == quietEnd ? _self.quietEnd : quietEnd // ignore: cast_nullable_to_non_nullable
as String,tz: null == tz ? _self.tz : tz // ignore: cast_nullable_to_non_nullable
as String,unavailableUntil: freezed == unavailableUntil ? _self.unavailableUntil : unavailableUntil // ignore: cast_nullable_to_non_nullable
as String?,criticalBypassOk: null == criticalBypassOk ? _self.criticalBypassOk : criticalBypassOk // ignore: cast_nullable_to_non_nullable
as bool,
  ));
}

}


/// Adds pattern-matching-related methods to [NotificationPreferences].
extension NotificationPreferencesPatterns on NotificationPreferences {
/// A variant of `map` that fallback to returning `orElse`.
///
/// It is equivalent to doing:
/// ```dart
/// switch (sealedClass) {
///   case final Subclass value:
///     return ...;
///   case _:
///     return orElse();
/// }
/// ```

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _NotificationPreferences value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _NotificationPreferences() when $default != null:
return $default(_that);case _:
  return orElse();

}
}
/// A `switch`-like method, using callbacks.
///
/// Callbacks receives the raw object, upcasted.
/// It is equivalent to doing:
/// ```dart
/// switch (sealedClass) {
///   case final Subclass value:
///     return ...;
///   case final Subclass2 value:
///     return ...;
/// }
/// ```

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _NotificationPreferences value)  $default,){
final _that = this;
switch (_that) {
case _NotificationPreferences():
return $default(_that);case _:
  throw StateError('Unexpected subclass');

}
}
/// A variant of `map` that fallback to returning `null`.
///
/// It is equivalent to doing:
/// ```dart
/// switch (sealedClass) {
///   case final Subclass value:
///     return ...;
///   case _:
///     return null;
/// }
/// ```

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _NotificationPreferences value)?  $default,){
final _that = this;
switch (_that) {
case _NotificationPreferences() when $default != null:
return $default(_that);case _:
  return null;

}
}
/// A variant of `when` that fallback to an `orElse` callback.
///
/// It is equivalent to doing:
/// ```dart
/// switch (sealedClass) {
///   case Subclass(:final field):
///     return ...;
///   case _:
///     return orElse();
/// }
/// ```

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function(@JsonKey(name: 'push_enabled')  bool pushEnabled, @JsonKey(name: 'quiet_start')  String quietStart, @JsonKey(name: 'quiet_end')  String quietEnd,  String tz, @JsonKey(name: 'unavailable_until')  String? unavailableUntil, @JsonKey(name: 'critical_bypass_ok')  bool criticalBypassOk)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _NotificationPreferences() when $default != null:
return $default(_that.pushEnabled,_that.quietStart,_that.quietEnd,_that.tz,_that.unavailableUntil,_that.criticalBypassOk);case _:
  return orElse();

}
}
/// A `switch`-like method, using callbacks.
///
/// As opposed to `map`, this offers destructuring.
/// It is equivalent to doing:
/// ```dart
/// switch (sealedClass) {
///   case Subclass(:final field):
///     return ...;
///   case Subclass2(:final field2):
///     return ...;
/// }
/// ```

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function(@JsonKey(name: 'push_enabled')  bool pushEnabled, @JsonKey(name: 'quiet_start')  String quietStart, @JsonKey(name: 'quiet_end')  String quietEnd,  String tz, @JsonKey(name: 'unavailable_until')  String? unavailableUntil, @JsonKey(name: 'critical_bypass_ok')  bool criticalBypassOk)  $default,) {final _that = this;
switch (_that) {
case _NotificationPreferences():
return $default(_that.pushEnabled,_that.quietStart,_that.quietEnd,_that.tz,_that.unavailableUntil,_that.criticalBypassOk);case _:
  throw StateError('Unexpected subclass');

}
}
/// A variant of `when` that fallback to returning `null`
///
/// It is equivalent to doing:
/// ```dart
/// switch (sealedClass) {
///   case Subclass(:final field):
///     return ...;
///   case _:
///     return null;
/// }
/// ```

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function(@JsonKey(name: 'push_enabled')  bool pushEnabled, @JsonKey(name: 'quiet_start')  String quietStart, @JsonKey(name: 'quiet_end')  String quietEnd,  String tz, @JsonKey(name: 'unavailable_until')  String? unavailableUntil, @JsonKey(name: 'critical_bypass_ok')  bool criticalBypassOk)?  $default,) {final _that = this;
switch (_that) {
case _NotificationPreferences() when $default != null:
return $default(_that.pushEnabled,_that.quietStart,_that.quietEnd,_that.tz,_that.unavailableUntil,_that.criticalBypassOk);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _NotificationPreferences implements NotificationPreferences {
  const _NotificationPreferences({@JsonKey(name: 'push_enabled') this.pushEnabled = true, @JsonKey(name: 'quiet_start') this.quietStart = '22:00', @JsonKey(name: 'quiet_end') this.quietEnd = '07:00', this.tz = 'Asia/Kolkata', @JsonKey(name: 'unavailable_until') this.unavailableUntil, @JsonKey(name: 'critical_bypass_ok') this.criticalBypassOk = false});
  factory _NotificationPreferences.fromJson(Map<String, dynamic> json) => _$NotificationPreferencesFromJson(json);

@override@JsonKey(name: 'push_enabled') final  bool pushEnabled;
@override@JsonKey(name: 'quiet_start') final  String quietStart;
@override@JsonKey(name: 'quiet_end') final  String quietEnd;
@override@JsonKey() final  String tz;
@override@JsonKey(name: 'unavailable_until') final  String? unavailableUntil;
@override@JsonKey(name: 'critical_bypass_ok') final  bool criticalBypassOk;

/// Create a copy of NotificationPreferences
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$NotificationPreferencesCopyWith<_NotificationPreferences> get copyWith => __$NotificationPreferencesCopyWithImpl<_NotificationPreferences>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$NotificationPreferencesToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _NotificationPreferences&&(identical(other.pushEnabled, pushEnabled) || other.pushEnabled == pushEnabled)&&(identical(other.quietStart, quietStart) || other.quietStart == quietStart)&&(identical(other.quietEnd, quietEnd) || other.quietEnd == quietEnd)&&(identical(other.tz, tz) || other.tz == tz)&&(identical(other.unavailableUntil, unavailableUntil) || other.unavailableUntil == unavailableUntil)&&(identical(other.criticalBypassOk, criticalBypassOk) || other.criticalBypassOk == criticalBypassOk));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,pushEnabled,quietStart,quietEnd,tz,unavailableUntil,criticalBypassOk);
}

@override
String toString() {
    return 'NotificationPreferences(pushEnabled: $pushEnabled, quietStart: $quietStart, quietEnd: $quietEnd, tz: $tz, unavailableUntil: $unavailableUntil, criticalBypassOk: $criticalBypassOk)';
}


}

/// @nodoc
abstract mixin class _$NotificationPreferencesCopyWith<$Res> implements $NotificationPreferencesCopyWith<$Res> {
  factory _$NotificationPreferencesCopyWith(_NotificationPreferences value, $Res Function(_NotificationPreferences) _then) = __$NotificationPreferencesCopyWithImpl;
@override @useResult
$Res call({
@JsonKey(name: 'push_enabled') bool pushEnabled,@JsonKey(name: 'quiet_start') String quietStart,@JsonKey(name: 'quiet_end') String quietEnd, String tz,@JsonKey(name: 'unavailable_until') String? unavailableUntil,@JsonKey(name: 'critical_bypass_ok') bool criticalBypassOk
});




}
/// @nodoc
class __$NotificationPreferencesCopyWithImpl<$Res>
    implements _$NotificationPreferencesCopyWith<$Res> {
  __$NotificationPreferencesCopyWithImpl(this._self, this._then);

  final _NotificationPreferences _self;
  final $Res Function(_NotificationPreferences) _then;

/// Create a copy of NotificationPreferences
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? pushEnabled = null,Object? quietStart = null,Object? quietEnd = null,Object? tz = null,Object? unavailableUntil = freezed,Object? criticalBypassOk = null,}) {
  return _then(_NotificationPreferences(
pushEnabled: null == pushEnabled ? _self.pushEnabled : pushEnabled // ignore: cast_nullable_to_non_nullable
as bool,quietStart: null == quietStart ? _self.quietStart : quietStart // ignore: cast_nullable_to_non_nullable
as String,quietEnd: null == quietEnd ? _self.quietEnd : quietEnd // ignore: cast_nullable_to_non_nullable
as String,tz: null == tz ? _self.tz : tz // ignore: cast_nullable_to_non_nullable
as String,unavailableUntil: freezed == unavailableUntil ? _self.unavailableUntil : unavailableUntil // ignore: cast_nullable_to_non_nullable
as String?,criticalBypassOk: null == criticalBypassOk ? _self.criticalBypassOk : criticalBypassOk // ignore: cast_nullable_to_non_nullable
as bool,
  ));
}


}

// dart format on
