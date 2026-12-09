// GENERATED CODE - DO NOT MODIFY BY HAND
// coverage:ignore-file
// ignore_for_file: type=lint, type=warning, deprecated_member_use, deprecated_member_use_from_same_package
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'blood_request.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// dart format off
T _$identity<T>(T value) => value;

/// @nodoc
mixin _$MyState {

@JsonKey(unknownEnumValue: MyStateCode.unknown) MyStateCode get code; String? get reason;@JsonKey(name: 'eligible_on') String? get eligibleOn;
/// Create a copy of MyState
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$MyStateCopyWith<MyState> get copyWith => _$MyStateCopyWithImpl<MyState>(this as MyState, _$identity);

  /// Serializes this MyState to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as MyState;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is MyState&&(identical(other.code, _this.code) || other.code == _this.code)&&(identical(other.reason, _this.reason) || other.reason == _this.reason)&&(identical(other.eligibleOn, _this.eligibleOn) || other.eligibleOn == _this.eligibleOn));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as MyState;
  return Object.hash(runtimeType,_this.code,_this.reason,_this.eligibleOn);
}

@override
String toString() {
  final _this = this as MyState;
  return 'MyState(code: ${_this.code}, reason: ${_this.reason}, eligibleOn: ${_this.eligibleOn})';
}


}

/// @nodoc
abstract mixin class $MyStateCopyWith<$Res>  {
  factory $MyStateCopyWith(MyState value, $Res Function(MyState) _then) = _$MyStateCopyWithImpl;
@useResult
$Res call({
@JsonKey(unknownEnumValue: MyStateCode.unknown) MyStateCode code, String? reason,@JsonKey(name: 'eligible_on') String? eligibleOn
});




}
/// @nodoc
class _$MyStateCopyWithImpl<$Res>
    implements $MyStateCopyWith<$Res> {
  _$MyStateCopyWithImpl(this._self, this._then);

  final MyState _self;
  final $Res Function(MyState) _then;

/// Create a copy of MyState
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? code = null,Object? reason = freezed,Object? eligibleOn = freezed,}) {
  return _then(MyState(
code: null == code ? _self.code : code // ignore: cast_nullable_to_non_nullable
as MyStateCode,reason: freezed == reason ? _self.reason : reason // ignore: cast_nullable_to_non_nullable
as String?,eligibleOn: freezed == eligibleOn ? _self.eligibleOn : eligibleOn // ignore: cast_nullable_to_non_nullable
as String?,
  ));
}

}


/// Adds pattern-matching-related methods to [MyState].
extension MyStatePatterns on MyState {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _MyState value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _MyState() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _MyState value)  $default,){
final _that = this;
switch (_that) {
case _MyState():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _MyState value)?  $default,){
final _that = this;
switch (_that) {
case _MyState() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function(@JsonKey(unknownEnumValue: MyStateCode.unknown)  MyStateCode code,  String? reason, @JsonKey(name: 'eligible_on')  String? eligibleOn)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _MyState() when $default != null:
return $default(_that.code,_that.reason,_that.eligibleOn);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function(@JsonKey(unknownEnumValue: MyStateCode.unknown)  MyStateCode code,  String? reason, @JsonKey(name: 'eligible_on')  String? eligibleOn)  $default,) {final _that = this;
switch (_that) {
case _MyState():
return $default(_that.code,_that.reason,_that.eligibleOn);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function(@JsonKey(unknownEnumValue: MyStateCode.unknown)  MyStateCode code,  String? reason, @JsonKey(name: 'eligible_on')  String? eligibleOn)?  $default,) {final _that = this;
switch (_that) {
case _MyState() when $default != null:
return $default(_that.code,_that.reason,_that.eligibleOn);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _MyState implements MyState {
  const _MyState({@JsonKey(unknownEnumValue: MyStateCode.unknown) required this.code, this.reason, @JsonKey(name: 'eligible_on') this.eligibleOn});
  factory _MyState.fromJson(Map<String, dynamic> json) => _$MyStateFromJson(json);

@override@JsonKey(unknownEnumValue: MyStateCode.unknown) final  MyStateCode code;
@override final  String? reason;
@override@JsonKey(name: 'eligible_on') final  String? eligibleOn;

/// Create a copy of MyState
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$MyStateCopyWith<_MyState> get copyWith => __$MyStateCopyWithImpl<_MyState>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$MyStateToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _MyState&&(identical(other.code, code) || other.code == code)&&(identical(other.reason, reason) || other.reason == reason)&&(identical(other.eligibleOn, eligibleOn) || other.eligibleOn == eligibleOn));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,code,reason,eligibleOn);
}

@override
String toString() {
    return 'MyState(code: $code, reason: $reason, eligibleOn: $eligibleOn)';
}


}

/// @nodoc
abstract mixin class _$MyStateCopyWith<$Res> implements $MyStateCopyWith<$Res> {
  factory _$MyStateCopyWith(_MyState value, $Res Function(_MyState) _then) = __$MyStateCopyWithImpl;
@override @useResult
$Res call({
@JsonKey(unknownEnumValue: MyStateCode.unknown) MyStateCode code, String? reason,@JsonKey(name: 'eligible_on') String? eligibleOn
});




}
/// @nodoc
class __$MyStateCopyWithImpl<$Res>
    implements _$MyStateCopyWith<$Res> {
  __$MyStateCopyWithImpl(this._self, this._then);

  final _MyState _self;
  final $Res Function(_MyState) _then;

/// Create a copy of MyState
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? code = null,Object? reason = freezed,Object? eligibleOn = freezed,}) {
  return _then(_MyState(
code: null == code ? _self.code : code // ignore: cast_nullable_to_non_nullable
as MyStateCode,reason: freezed == reason ? _self.reason : reason // ignore: cast_nullable_to_non_nullable
as String?,eligibleOn: freezed == eligibleOn ? _self.eligibleOn : eligibleOn // ignore: cast_nullable_to_non_nullable
as String?,
  ));
}


}


/// @nodoc
mixin _$MyResponseRef {

 int get id; String get status;@JsonKey(name: 'created_at') DateTime? get createdAt;
/// Create a copy of MyResponseRef
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$MyResponseRefCopyWith<MyResponseRef> get copyWith => _$MyResponseRefCopyWithImpl<MyResponseRef>(this as MyResponseRef, _$identity);

  /// Serializes this MyResponseRef to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as MyResponseRef;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is MyResponseRef&&(identical(other.id, _this.id) || other.id == _this.id)&&(identical(other.status, _this.status) || other.status == _this.status)&&(identical(other.createdAt, _this.createdAt) || other.createdAt == _this.createdAt));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as MyResponseRef;
  return Object.hash(runtimeType,_this.id,_this.status,_this.createdAt);
}

@override
String toString() {
  final _this = this as MyResponseRef;
  return 'MyResponseRef(id: ${_this.id}, status: ${_this.status}, createdAt: ${_this.createdAt})';
}


}

/// @nodoc
abstract mixin class $MyResponseRefCopyWith<$Res>  {
  factory $MyResponseRefCopyWith(MyResponseRef value, $Res Function(MyResponseRef) _then) = _$MyResponseRefCopyWithImpl;
@useResult
$Res call({
 int id, String status,@JsonKey(name: 'created_at') DateTime? createdAt
});




}
/// @nodoc
class _$MyResponseRefCopyWithImpl<$Res>
    implements $MyResponseRefCopyWith<$Res> {
  _$MyResponseRefCopyWithImpl(this._self, this._then);

  final MyResponseRef _self;
  final $Res Function(MyResponseRef) _then;

/// Create a copy of MyResponseRef
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? id = null,Object? status = null,Object? createdAt = freezed,}) {
  return _then(MyResponseRef(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,createdAt: freezed == createdAt ? _self.createdAt : createdAt // ignore: cast_nullable_to_non_nullable
as DateTime?,
  ));
}

}


/// Adds pattern-matching-related methods to [MyResponseRef].
extension MyResponseRefPatterns on MyResponseRef {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _MyResponseRef value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _MyResponseRef() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _MyResponseRef value)  $default,){
final _that = this;
switch (_that) {
case _MyResponseRef():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _MyResponseRef value)?  $default,){
final _that = this;
switch (_that) {
case _MyResponseRef() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function( int id,  String status, @JsonKey(name: 'created_at')  DateTime? createdAt)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _MyResponseRef() when $default != null:
return $default(_that.id,_that.status,_that.createdAt);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function( int id,  String status, @JsonKey(name: 'created_at')  DateTime? createdAt)  $default,) {final _that = this;
switch (_that) {
case _MyResponseRef():
return $default(_that.id,_that.status,_that.createdAt);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function( int id,  String status, @JsonKey(name: 'created_at')  DateTime? createdAt)?  $default,) {final _that = this;
switch (_that) {
case _MyResponseRef() when $default != null:
return $default(_that.id,_that.status,_that.createdAt);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _MyResponseRef implements MyResponseRef {
  const _MyResponseRef({required this.id, required this.status, @JsonKey(name: 'created_at') this.createdAt});
  factory _MyResponseRef.fromJson(Map<String, dynamic> json) => _$MyResponseRefFromJson(json);

@override final  int id;
@override final  String status;
@override@JsonKey(name: 'created_at') final  DateTime? createdAt;

/// Create a copy of MyResponseRef
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$MyResponseRefCopyWith<_MyResponseRef> get copyWith => __$MyResponseRefCopyWithImpl<_MyResponseRef>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$MyResponseRefToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _MyResponseRef&&(identical(other.id, id) || other.id == id)&&(identical(other.status, status) || other.status == status)&&(identical(other.createdAt, createdAt) || other.createdAt == createdAt));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,id,status,createdAt);
}

@override
String toString() {
    return 'MyResponseRef(id: $id, status: $status, createdAt: $createdAt)';
}


}

/// @nodoc
abstract mixin class _$MyResponseRefCopyWith<$Res> implements $MyResponseRefCopyWith<$Res> {
  factory _$MyResponseRefCopyWith(_MyResponseRef value, $Res Function(_MyResponseRef) _then) = __$MyResponseRefCopyWithImpl;
@override @useResult
$Res call({
 int id, String status,@JsonKey(name: 'created_at') DateTime? createdAt
});




}
/// @nodoc
class __$MyResponseRefCopyWithImpl<$Res>
    implements _$MyResponseRefCopyWith<$Res> {
  __$MyResponseRefCopyWithImpl(this._self, this._then);

  final _MyResponseRef _self;
  final $Res Function(_MyResponseRef) _then;

/// Create a copy of MyResponseRef
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? id = null,Object? status = null,Object? createdAt = freezed,}) {
  return _then(_MyResponseRef(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,createdAt: freezed == createdAt ? _self.createdAt : createdAt // ignore: cast_nullable_to_non_nullable
as DateTime?,
  ));
}


}


/// @nodoc
mixin _$BloodRequest {

 int get id; String get hospital; String get group; int get units; int get committed; String get urgency;@JsonKey(name: 'required_date') DateTime? get requiredDate; String get status;@JsonKey(name: 'my_state') MyState? get myState;@JsonKey(name: 'google_maps_link') String? get googleMapsLink;@JsonKey(name: 'my_response') MyResponseRef? get myResponse;
/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$BloodRequestCopyWith<BloodRequest> get copyWith => _$BloodRequestCopyWithImpl<BloodRequest>(this as BloodRequest, _$identity);

  /// Serializes this BloodRequest to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as BloodRequest;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is BloodRequest&&(identical(other.id, _this.id) || other.id == _this.id)&&(identical(other.hospital, _this.hospital) || other.hospital == _this.hospital)&&(identical(other.group, _this.group) || other.group == _this.group)&&(identical(other.units, _this.units) || other.units == _this.units)&&(identical(other.committed, _this.committed) || other.committed == _this.committed)&&(identical(other.urgency, _this.urgency) || other.urgency == _this.urgency)&&(identical(other.requiredDate, _this.requiredDate) || other.requiredDate == _this.requiredDate)&&(identical(other.status, _this.status) || other.status == _this.status)&&(identical(other.myState, _this.myState) || other.myState == _this.myState)&&(identical(other.googleMapsLink, _this.googleMapsLink) || other.googleMapsLink == _this.googleMapsLink)&&(identical(other.myResponse, _this.myResponse) || other.myResponse == _this.myResponse));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as BloodRequest;
  return Object.hash(runtimeType,_this.id,_this.hospital,_this.group,_this.units,_this.committed,_this.urgency,_this.requiredDate,_this.status,_this.myState,_this.googleMapsLink,_this.myResponse);
}

@override
String toString() {
  final _this = this as BloodRequest;
  return 'BloodRequest(id: ${_this.id}, hospital: ${_this.hospital}, group: ${_this.group}, units: ${_this.units}, committed: ${_this.committed}, urgency: ${_this.urgency}, requiredDate: ${_this.requiredDate}, status: ${_this.status}, myState: ${_this.myState}, googleMapsLink: ${_this.googleMapsLink}, myResponse: ${_this.myResponse})';
}


}

/// @nodoc
abstract mixin class $BloodRequestCopyWith<$Res>  {
  factory $BloodRequestCopyWith(BloodRequest value, $Res Function(BloodRequest) _then) = _$BloodRequestCopyWithImpl;
@useResult
$Res call({
 int id, String hospital, String group, int units, int committed, String urgency,@JsonKey(name: 'required_date') DateTime? requiredDate, String status,@JsonKey(name: 'my_state') MyState? myState,@JsonKey(name: 'google_maps_link') String? googleMapsLink,@JsonKey(name: 'my_response') MyResponseRef? myResponse
});


$MyStateCopyWith<$Res>? get myState;$MyResponseRefCopyWith<$Res>? get myResponse;

}
/// @nodoc
class _$BloodRequestCopyWithImpl<$Res>
    implements $BloodRequestCopyWith<$Res> {
  _$BloodRequestCopyWithImpl(this._self, this._then);

  final BloodRequest _self;
  final $Res Function(BloodRequest) _then;

/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? id = null,Object? hospital = null,Object? group = null,Object? units = null,Object? committed = null,Object? urgency = null,Object? requiredDate = freezed,Object? status = null,Object? myState = freezed,Object? googleMapsLink = freezed,Object? myResponse = freezed,}) {
  return _then(BloodRequest(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,hospital: null == hospital ? _self.hospital : hospital // ignore: cast_nullable_to_non_nullable
as String,group: null == group ? _self.group : group // ignore: cast_nullable_to_non_nullable
as String,units: null == units ? _self.units : units // ignore: cast_nullable_to_non_nullable
as int,committed: null == committed ? _self.committed : committed // ignore: cast_nullable_to_non_nullable
as int,urgency: null == urgency ? _self.urgency : urgency // ignore: cast_nullable_to_non_nullable
as String,requiredDate: freezed == requiredDate ? _self.requiredDate : requiredDate // ignore: cast_nullable_to_non_nullable
as DateTime?,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,myState: freezed == myState ? _self.myState : myState // ignore: cast_nullable_to_non_nullable
as MyState?,googleMapsLink: freezed == googleMapsLink ? _self.googleMapsLink : googleMapsLink // ignore: cast_nullable_to_non_nullable
as String?,myResponse: freezed == myResponse ? _self.myResponse : myResponse // ignore: cast_nullable_to_non_nullable
as MyResponseRef?,
  ));
}
/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$MyStateCopyWith<$Res>? get myState {
    if (_self.myState == null) {
    return null;
  }

  return $MyStateCopyWith<$Res>(_self.myState!, (value) {
    return _then(_self.copyWith(myState: value));
  });
}/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$MyResponseRefCopyWith<$Res>? get myResponse {
    if (_self.myResponse == null) {
    return null;
  }

  return $MyResponseRefCopyWith<$Res>(_self.myResponse!, (value) {
    return _then(_self.copyWith(myResponse: value));
  });
}
}


/// Adds pattern-matching-related methods to [BloodRequest].
extension BloodRequestPatterns on BloodRequest {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _BloodRequest value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _BloodRequest() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _BloodRequest value)  $default,){
final _that = this;
switch (_that) {
case _BloodRequest():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _BloodRequest value)?  $default,){
final _that = this;
switch (_that) {
case _BloodRequest() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function( int id,  String hospital,  String group,  int units,  int committed,  String urgency, @JsonKey(name: 'required_date')  DateTime? requiredDate,  String status, @JsonKey(name: 'my_state')  MyState? myState, @JsonKey(name: 'google_maps_link')  String? googleMapsLink, @JsonKey(name: 'my_response')  MyResponseRef? myResponse)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _BloodRequest() when $default != null:
return $default(_that.id,_that.hospital,_that.group,_that.units,_that.committed,_that.urgency,_that.requiredDate,_that.status,_that.myState,_that.googleMapsLink,_that.myResponse);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function( int id,  String hospital,  String group,  int units,  int committed,  String urgency, @JsonKey(name: 'required_date')  DateTime? requiredDate,  String status, @JsonKey(name: 'my_state')  MyState? myState, @JsonKey(name: 'google_maps_link')  String? googleMapsLink, @JsonKey(name: 'my_response')  MyResponseRef? myResponse)  $default,) {final _that = this;
switch (_that) {
case _BloodRequest():
return $default(_that.id,_that.hospital,_that.group,_that.units,_that.committed,_that.urgency,_that.requiredDate,_that.status,_that.myState,_that.googleMapsLink,_that.myResponse);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function( int id,  String hospital,  String group,  int units,  int committed,  String urgency, @JsonKey(name: 'required_date')  DateTime? requiredDate,  String status, @JsonKey(name: 'my_state')  MyState? myState, @JsonKey(name: 'google_maps_link')  String? googleMapsLink, @JsonKey(name: 'my_response')  MyResponseRef? myResponse)?  $default,) {final _that = this;
switch (_that) {
case _BloodRequest() when $default != null:
return $default(_that.id,_that.hospital,_that.group,_that.units,_that.committed,_that.urgency,_that.requiredDate,_that.status,_that.myState,_that.googleMapsLink,_that.myResponse);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _BloodRequest implements BloodRequest {
  const _BloodRequest({required this.id, required this.hospital, required this.group, required this.units, this.committed = 0, this.urgency = 'normal', @JsonKey(name: 'required_date') this.requiredDate, this.status = 'open', @JsonKey(name: 'my_state') this.myState, @JsonKey(name: 'google_maps_link') this.googleMapsLink, @JsonKey(name: 'my_response') this.myResponse});
  factory _BloodRequest.fromJson(Map<String, dynamic> json) => _$BloodRequestFromJson(json);

@override final  int id;
@override final  String hospital;
@override final  String group;
@override final  int units;
@override@JsonKey() final  int committed;
@override@JsonKey() final  String urgency;
@override@JsonKey(name: 'required_date') final  DateTime? requiredDate;
@override@JsonKey() final  String status;
@override@JsonKey(name: 'my_state') final  MyState? myState;
@override@JsonKey(name: 'google_maps_link') final  String? googleMapsLink;
@override@JsonKey(name: 'my_response') final  MyResponseRef? myResponse;

/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$BloodRequestCopyWith<_BloodRequest> get copyWith => __$BloodRequestCopyWithImpl<_BloodRequest>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$BloodRequestToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _BloodRequest&&(identical(other.id, id) || other.id == id)&&(identical(other.hospital, hospital) || other.hospital == hospital)&&(identical(other.group, group) || other.group == group)&&(identical(other.units, units) || other.units == units)&&(identical(other.committed, committed) || other.committed == committed)&&(identical(other.urgency, urgency) || other.urgency == urgency)&&(identical(other.requiredDate, requiredDate) || other.requiredDate == requiredDate)&&(identical(other.status, status) || other.status == status)&&(identical(other.myState, myState) || other.myState == myState)&&(identical(other.googleMapsLink, googleMapsLink) || other.googleMapsLink == googleMapsLink)&&(identical(other.myResponse, myResponse) || other.myResponse == myResponse));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,id,hospital,group,units,committed,urgency,requiredDate,status,myState,googleMapsLink,myResponse);
}

@override
String toString() {
    return 'BloodRequest(id: $id, hospital: $hospital, group: $group, units: $units, committed: $committed, urgency: $urgency, requiredDate: $requiredDate, status: $status, myState: $myState, googleMapsLink: $googleMapsLink, myResponse: $myResponse)';
}


}

/// @nodoc
abstract mixin class _$BloodRequestCopyWith<$Res> implements $BloodRequestCopyWith<$Res> {
  factory _$BloodRequestCopyWith(_BloodRequest value, $Res Function(_BloodRequest) _then) = __$BloodRequestCopyWithImpl;
@override @useResult
$Res call({
 int id, String hospital, String group, int units, int committed, String urgency,@JsonKey(name: 'required_date') DateTime? requiredDate, String status,@JsonKey(name: 'my_state') MyState? myState,@JsonKey(name: 'google_maps_link') String? googleMapsLink,@JsonKey(name: 'my_response') MyResponseRef? myResponse
});


@override $MyStateCopyWith<$Res>? get myState;@override $MyResponseRefCopyWith<$Res>? get myResponse;

}
/// @nodoc
class __$BloodRequestCopyWithImpl<$Res>
    implements _$BloodRequestCopyWith<$Res> {
  __$BloodRequestCopyWithImpl(this._self, this._then);

  final _BloodRequest _self;
  final $Res Function(_BloodRequest) _then;

/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? id = null,Object? hospital = null,Object? group = null,Object? units = null,Object? committed = null,Object? urgency = null,Object? requiredDate = freezed,Object? status = null,Object? myState = freezed,Object? googleMapsLink = freezed,Object? myResponse = freezed,}) {
  return _then(_BloodRequest(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,hospital: null == hospital ? _self.hospital : hospital // ignore: cast_nullable_to_non_nullable
as String,group: null == group ? _self.group : group // ignore: cast_nullable_to_non_nullable
as String,units: null == units ? _self.units : units // ignore: cast_nullable_to_non_nullable
as int,committed: null == committed ? _self.committed : committed // ignore: cast_nullable_to_non_nullable
as int,urgency: null == urgency ? _self.urgency : urgency // ignore: cast_nullable_to_non_nullable
as String,requiredDate: freezed == requiredDate ? _self.requiredDate : requiredDate // ignore: cast_nullable_to_non_nullable
as DateTime?,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,myState: freezed == myState ? _self.myState : myState // ignore: cast_nullable_to_non_nullable
as MyState?,googleMapsLink: freezed == googleMapsLink ? _self.googleMapsLink : googleMapsLink // ignore: cast_nullable_to_non_nullable
as String?,myResponse: freezed == myResponse ? _self.myResponse : myResponse // ignore: cast_nullable_to_non_nullable
as MyResponseRef?,
  ));
}

/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$MyStateCopyWith<$Res>? get myState {
    if (_self.myState == null) {
    return null;
  }

  return $MyStateCopyWith<$Res>(_self.myState!, (value) {
    return _then(_self.copyWith(myState: value));
  });
}/// Create a copy of BloodRequest
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$MyResponseRefCopyWith<$Res>? get myResponse {
    if (_self.myResponse == null) {
    return null;
  }

  return $MyResponseRefCopyWith<$Res>(_self.myResponse!, (value) {
    return _then(_self.copyWith(myResponse: value));
  });
}
}

// dart format on
