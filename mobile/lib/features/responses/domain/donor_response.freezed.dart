// GENERATED CODE - DO NOT MODIFY BY HAND
// coverage:ignore-file
// ignore_for_file: type=lint, type=warning, deprecated_member_use, deprecated_member_use_from_same_package
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'donor_response.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// dart format off
T _$identity<T>(T value) => value;

/// @nodoc
mixin _$RequestSummary {

 int get id; String get hospital; String get group; int get units; String get urgency;@JsonKey(name: 'required_date') DateTime? get requiredDate; String get status;
/// Create a copy of RequestSummary
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$RequestSummaryCopyWith<RequestSummary> get copyWith => _$RequestSummaryCopyWithImpl<RequestSummary>(this as RequestSummary, _$identity);

  /// Serializes this RequestSummary to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as RequestSummary;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is RequestSummary&&(identical(other.id, _this.id) || other.id == _this.id)&&(identical(other.hospital, _this.hospital) || other.hospital == _this.hospital)&&(identical(other.group, _this.group) || other.group == _this.group)&&(identical(other.units, _this.units) || other.units == _this.units)&&(identical(other.urgency, _this.urgency) || other.urgency == _this.urgency)&&(identical(other.requiredDate, _this.requiredDate) || other.requiredDate == _this.requiredDate)&&(identical(other.status, _this.status) || other.status == _this.status));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as RequestSummary;
  return Object.hash(runtimeType,_this.id,_this.hospital,_this.group,_this.units,_this.urgency,_this.requiredDate,_this.status);
}

@override
String toString() {
  final _this = this as RequestSummary;
  return 'RequestSummary(id: ${_this.id}, hospital: ${_this.hospital}, group: ${_this.group}, units: ${_this.units}, urgency: ${_this.urgency}, requiredDate: ${_this.requiredDate}, status: ${_this.status})';
}


}

/// @nodoc
abstract mixin class $RequestSummaryCopyWith<$Res>  {
  factory $RequestSummaryCopyWith(RequestSummary value, $Res Function(RequestSummary) _then) = _$RequestSummaryCopyWithImpl;
@useResult
$Res call({
 int id, String hospital, String group, int units, String urgency,@JsonKey(name: 'required_date') DateTime? requiredDate, String status
});




}
/// @nodoc
class _$RequestSummaryCopyWithImpl<$Res>
    implements $RequestSummaryCopyWith<$Res> {
  _$RequestSummaryCopyWithImpl(this._self, this._then);

  final RequestSummary _self;
  final $Res Function(RequestSummary) _then;

/// Create a copy of RequestSummary
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? id = null,Object? hospital = null,Object? group = null,Object? units = null,Object? urgency = null,Object? requiredDate = freezed,Object? status = null,}) {
  return _then(RequestSummary(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,hospital: null == hospital ? _self.hospital : hospital // ignore: cast_nullable_to_non_nullable
as String,group: null == group ? _self.group : group // ignore: cast_nullable_to_non_nullable
as String,units: null == units ? _self.units : units // ignore: cast_nullable_to_non_nullable
as int,urgency: null == urgency ? _self.urgency : urgency // ignore: cast_nullable_to_non_nullable
as String,requiredDate: freezed == requiredDate ? _self.requiredDate : requiredDate // ignore: cast_nullable_to_non_nullable
as DateTime?,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,
  ));
}

}


/// Adds pattern-matching-related methods to [RequestSummary].
extension RequestSummaryPatterns on RequestSummary {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _RequestSummary value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _RequestSummary() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _RequestSummary value)  $default,){
final _that = this;
switch (_that) {
case _RequestSummary():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _RequestSummary value)?  $default,){
final _that = this;
switch (_that) {
case _RequestSummary() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function( int id,  String hospital,  String group,  int units,  String urgency, @JsonKey(name: 'required_date')  DateTime? requiredDate,  String status)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _RequestSummary() when $default != null:
return $default(_that.id,_that.hospital,_that.group,_that.units,_that.urgency,_that.requiredDate,_that.status);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function( int id,  String hospital,  String group,  int units,  String urgency, @JsonKey(name: 'required_date')  DateTime? requiredDate,  String status)  $default,) {final _that = this;
switch (_that) {
case _RequestSummary():
return $default(_that.id,_that.hospital,_that.group,_that.units,_that.urgency,_that.requiredDate,_that.status);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function( int id,  String hospital,  String group,  int units,  String urgency, @JsonKey(name: 'required_date')  DateTime? requiredDate,  String status)?  $default,) {final _that = this;
switch (_that) {
case _RequestSummary() when $default != null:
return $default(_that.id,_that.hospital,_that.group,_that.units,_that.urgency,_that.requiredDate,_that.status);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _RequestSummary implements RequestSummary {
  const _RequestSummary({required this.id, required this.hospital, required this.group, required this.units, this.urgency = 'normal', @JsonKey(name: 'required_date') this.requiredDate, this.status = 'open'});
  factory _RequestSummary.fromJson(Map<String, dynamic> json) => _$RequestSummaryFromJson(json);

@override final  int id;
@override final  String hospital;
@override final  String group;
@override final  int units;
@override@JsonKey() final  String urgency;
@override@JsonKey(name: 'required_date') final  DateTime? requiredDate;
@override@JsonKey() final  String status;

/// Create a copy of RequestSummary
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$RequestSummaryCopyWith<_RequestSummary> get copyWith => __$RequestSummaryCopyWithImpl<_RequestSummary>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$RequestSummaryToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _RequestSummary&&(identical(other.id, id) || other.id == id)&&(identical(other.hospital, hospital) || other.hospital == hospital)&&(identical(other.group, group) || other.group == group)&&(identical(other.units, units) || other.units == units)&&(identical(other.urgency, urgency) || other.urgency == urgency)&&(identical(other.requiredDate, requiredDate) || other.requiredDate == requiredDate)&&(identical(other.status, status) || other.status == status));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,id,hospital,group,units,urgency,requiredDate,status);
}

@override
String toString() {
    return 'RequestSummary(id: $id, hospital: $hospital, group: $group, units: $units, urgency: $urgency, requiredDate: $requiredDate, status: $status)';
}


}

/// @nodoc
abstract mixin class _$RequestSummaryCopyWith<$Res> implements $RequestSummaryCopyWith<$Res> {
  factory _$RequestSummaryCopyWith(_RequestSummary value, $Res Function(_RequestSummary) _then) = __$RequestSummaryCopyWithImpl;
@override @useResult
$Res call({
 int id, String hospital, String group, int units, String urgency,@JsonKey(name: 'required_date') DateTime? requiredDate, String status
});




}
/// @nodoc
class __$RequestSummaryCopyWithImpl<$Res>
    implements _$RequestSummaryCopyWith<$Res> {
  __$RequestSummaryCopyWithImpl(this._self, this._then);

  final _RequestSummary _self;
  final $Res Function(_RequestSummary) _then;

/// Create a copy of RequestSummary
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? id = null,Object? hospital = null,Object? group = null,Object? units = null,Object? urgency = null,Object? requiredDate = freezed,Object? status = null,}) {
  return _then(_RequestSummary(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,hospital: null == hospital ? _self.hospital : hospital // ignore: cast_nullable_to_non_nullable
as String,group: null == group ? _self.group : group // ignore: cast_nullable_to_non_nullable
as String,units: null == units ? _self.units : units // ignore: cast_nullable_to_non_nullable
as int,urgency: null == urgency ? _self.urgency : urgency // ignore: cast_nullable_to_non_nullable
as String,requiredDate: freezed == requiredDate ? _self.requiredDate : requiredDate // ignore: cast_nullable_to_non_nullable
as DateTime?,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,
  ));
}


}


/// @nodoc
mixin _$DonorResponse {

 int get id; String get status;@JsonKey(name: 'request_id') int? get requestId; RequestSummary? get request;@JsonKey(name: 'late_cancel') bool? get lateCancel;@JsonKey(name: 'created_at') DateTime? get createdAt;@JsonKey(name: 'status_changed_at') DateTime? get statusChangedAt;
/// Create a copy of DonorResponse
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$DonorResponseCopyWith<DonorResponse> get copyWith => _$DonorResponseCopyWithImpl<DonorResponse>(this as DonorResponse, _$identity);

  /// Serializes this DonorResponse to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as DonorResponse;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is DonorResponse&&(identical(other.id, _this.id) || other.id == _this.id)&&(identical(other.status, _this.status) || other.status == _this.status)&&(identical(other.requestId, _this.requestId) || other.requestId == _this.requestId)&&(identical(other.request, _this.request) || other.request == _this.request)&&(identical(other.lateCancel, _this.lateCancel) || other.lateCancel == _this.lateCancel)&&(identical(other.createdAt, _this.createdAt) || other.createdAt == _this.createdAt)&&(identical(other.statusChangedAt, _this.statusChangedAt) || other.statusChangedAt == _this.statusChangedAt));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as DonorResponse;
  return Object.hash(runtimeType,_this.id,_this.status,_this.requestId,_this.request,_this.lateCancel,_this.createdAt,_this.statusChangedAt);
}

@override
String toString() {
  final _this = this as DonorResponse;
  return 'DonorResponse(id: ${_this.id}, status: ${_this.status}, requestId: ${_this.requestId}, request: ${_this.request}, lateCancel: ${_this.lateCancel}, createdAt: ${_this.createdAt}, statusChangedAt: ${_this.statusChangedAt})';
}


}

/// @nodoc
abstract mixin class $DonorResponseCopyWith<$Res>  {
  factory $DonorResponseCopyWith(DonorResponse value, $Res Function(DonorResponse) _then) = _$DonorResponseCopyWithImpl;
@useResult
$Res call({
 int id, String status,@JsonKey(name: 'request_id') int? requestId, RequestSummary? request,@JsonKey(name: 'late_cancel') bool? lateCancel,@JsonKey(name: 'created_at') DateTime? createdAt,@JsonKey(name: 'status_changed_at') DateTime? statusChangedAt
});


$RequestSummaryCopyWith<$Res>? get request;

}
/// @nodoc
class _$DonorResponseCopyWithImpl<$Res>
    implements $DonorResponseCopyWith<$Res> {
  _$DonorResponseCopyWithImpl(this._self, this._then);

  final DonorResponse _self;
  final $Res Function(DonorResponse) _then;

/// Create a copy of DonorResponse
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? id = null,Object? status = null,Object? requestId = freezed,Object? request = freezed,Object? lateCancel = freezed,Object? createdAt = freezed,Object? statusChangedAt = freezed,}) {
  return _then(DonorResponse(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,requestId: freezed == requestId ? _self.requestId : requestId // ignore: cast_nullable_to_non_nullable
as int?,request: freezed == request ? _self.request : request // ignore: cast_nullable_to_non_nullable
as RequestSummary?,lateCancel: freezed == lateCancel ? _self.lateCancel : lateCancel // ignore: cast_nullable_to_non_nullable
as bool?,createdAt: freezed == createdAt ? _self.createdAt : createdAt // ignore: cast_nullable_to_non_nullable
as DateTime?,statusChangedAt: freezed == statusChangedAt ? _self.statusChangedAt : statusChangedAt // ignore: cast_nullable_to_non_nullable
as DateTime?,
  ));
}
/// Create a copy of DonorResponse
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$RequestSummaryCopyWith<$Res>? get request {
    if (_self.request == null) {
    return null;
  }

  return $RequestSummaryCopyWith<$Res>(_self.request!, (value) {
    return _then(_self.copyWith(request: value));
  });
}
}


/// Adds pattern-matching-related methods to [DonorResponse].
extension DonorResponsePatterns on DonorResponse {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _DonorResponse value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _DonorResponse() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _DonorResponse value)  $default,){
final _that = this;
switch (_that) {
case _DonorResponse():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _DonorResponse value)?  $default,){
final _that = this;
switch (_that) {
case _DonorResponse() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function( int id,  String status, @JsonKey(name: 'request_id')  int? requestId,  RequestSummary? request, @JsonKey(name: 'late_cancel')  bool? lateCancel, @JsonKey(name: 'created_at')  DateTime? createdAt, @JsonKey(name: 'status_changed_at')  DateTime? statusChangedAt)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _DonorResponse() when $default != null:
return $default(_that.id,_that.status,_that.requestId,_that.request,_that.lateCancel,_that.createdAt,_that.statusChangedAt);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function( int id,  String status, @JsonKey(name: 'request_id')  int? requestId,  RequestSummary? request, @JsonKey(name: 'late_cancel')  bool? lateCancel, @JsonKey(name: 'created_at')  DateTime? createdAt, @JsonKey(name: 'status_changed_at')  DateTime? statusChangedAt)  $default,) {final _that = this;
switch (_that) {
case _DonorResponse():
return $default(_that.id,_that.status,_that.requestId,_that.request,_that.lateCancel,_that.createdAt,_that.statusChangedAt);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function( int id,  String status, @JsonKey(name: 'request_id')  int? requestId,  RequestSummary? request, @JsonKey(name: 'late_cancel')  bool? lateCancel, @JsonKey(name: 'created_at')  DateTime? createdAt, @JsonKey(name: 'status_changed_at')  DateTime? statusChangedAt)?  $default,) {final _that = this;
switch (_that) {
case _DonorResponse() when $default != null:
return $default(_that.id,_that.status,_that.requestId,_that.request,_that.lateCancel,_that.createdAt,_that.statusChangedAt);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _DonorResponse implements DonorResponse {
  const _DonorResponse({required this.id, required this.status, @JsonKey(name: 'request_id') this.requestId, this.request, @JsonKey(name: 'late_cancel') this.lateCancel, @JsonKey(name: 'created_at') this.createdAt, @JsonKey(name: 'status_changed_at') this.statusChangedAt});
  factory _DonorResponse.fromJson(Map<String, dynamic> json) => _$DonorResponseFromJson(json);

@override final  int id;
@override final  String status;
@override@JsonKey(name: 'request_id') final  int? requestId;
@override final  RequestSummary? request;
@override@JsonKey(name: 'late_cancel') final  bool? lateCancel;
@override@JsonKey(name: 'created_at') final  DateTime? createdAt;
@override@JsonKey(name: 'status_changed_at') final  DateTime? statusChangedAt;

/// Create a copy of DonorResponse
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$DonorResponseCopyWith<_DonorResponse> get copyWith => __$DonorResponseCopyWithImpl<_DonorResponse>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$DonorResponseToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _DonorResponse&&(identical(other.id, id) || other.id == id)&&(identical(other.status, status) || other.status == status)&&(identical(other.requestId, requestId) || other.requestId == requestId)&&(identical(other.request, request) || other.request == request)&&(identical(other.lateCancel, lateCancel) || other.lateCancel == lateCancel)&&(identical(other.createdAt, createdAt) || other.createdAt == createdAt)&&(identical(other.statusChangedAt, statusChangedAt) || other.statusChangedAt == statusChangedAt));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,id,status,requestId,request,lateCancel,createdAt,statusChangedAt);
}

@override
String toString() {
    return 'DonorResponse(id: $id, status: $status, requestId: $requestId, request: $request, lateCancel: $lateCancel, createdAt: $createdAt, statusChangedAt: $statusChangedAt)';
}


}

/// @nodoc
abstract mixin class _$DonorResponseCopyWith<$Res> implements $DonorResponseCopyWith<$Res> {
  factory _$DonorResponseCopyWith(_DonorResponse value, $Res Function(_DonorResponse) _then) = __$DonorResponseCopyWithImpl;
@override @useResult
$Res call({
 int id, String status,@JsonKey(name: 'request_id') int? requestId, RequestSummary? request,@JsonKey(name: 'late_cancel') bool? lateCancel,@JsonKey(name: 'created_at') DateTime? createdAt,@JsonKey(name: 'status_changed_at') DateTime? statusChangedAt
});


@override $RequestSummaryCopyWith<$Res>? get request;

}
/// @nodoc
class __$DonorResponseCopyWithImpl<$Res>
    implements _$DonorResponseCopyWith<$Res> {
  __$DonorResponseCopyWithImpl(this._self, this._then);

  final _DonorResponse _self;
  final $Res Function(_DonorResponse) _then;

/// Create a copy of DonorResponse
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? id = null,Object? status = null,Object? requestId = freezed,Object? request = freezed,Object? lateCancel = freezed,Object? createdAt = freezed,Object? statusChangedAt = freezed,}) {
  return _then(_DonorResponse(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as int,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,requestId: freezed == requestId ? _self.requestId : requestId // ignore: cast_nullable_to_non_nullable
as int?,request: freezed == request ? _self.request : request // ignore: cast_nullable_to_non_nullable
as RequestSummary?,lateCancel: freezed == lateCancel ? _self.lateCancel : lateCancel // ignore: cast_nullable_to_non_nullable
as bool?,createdAt: freezed == createdAt ? _self.createdAt : createdAt // ignore: cast_nullable_to_non_nullable
as DateTime?,statusChangedAt: freezed == statusChangedAt ? _self.statusChangedAt : statusChangedAt // ignore: cast_nullable_to_non_nullable
as DateTime?,
  ));
}

/// Create a copy of DonorResponse
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$RequestSummaryCopyWith<$Res>? get request {
    if (_self.request == null) {
    return null;
  }

  return $RequestSummaryCopyWith<$Res>(_self.request!, (value) {
    return _then(_self.copyWith(request: value));
  });
}
}

// dart format on
