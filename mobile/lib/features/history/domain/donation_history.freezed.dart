// GENERATED CODE - DO NOT MODIFY BY HAND
// coverage:ignore-file
// ignore_for_file: type=lint, type=warning, deprecated_member_use, deprecated_member_use_from_same_package
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'donation_history.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// dart format off
T _$identity<T>(T value) => value;

/// @nodoc
mixin _$HistorySummary {

@JsonKey(name: 'approved_count') int get approvedCount;@JsonKey(name: 'last_donation_date') String? get lastDonationDate;@JsonKey(name: 'next_eligible_date') String? get nextEligibleDate; List<String> get badges;
/// Create a copy of HistorySummary
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$HistorySummaryCopyWith<HistorySummary> get copyWith => _$HistorySummaryCopyWithImpl<HistorySummary>(this as HistorySummary, _$identity);

  /// Serializes this HistorySummary to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as HistorySummary;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is HistorySummary&&(identical(other.approvedCount, _this.approvedCount) || other.approvedCount == _this.approvedCount)&&(identical(other.lastDonationDate, _this.lastDonationDate) || other.lastDonationDate == _this.lastDonationDate)&&(identical(other.nextEligibleDate, _this.nextEligibleDate) || other.nextEligibleDate == _this.nextEligibleDate)&&const DeepCollectionEquality().equals(other.badges, _this.badges));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as HistorySummary;
  return Object.hash(runtimeType,_this.approvedCount,_this.lastDonationDate,_this.nextEligibleDate,const DeepCollectionEquality().hash(_this.badges));
}

@override
String toString() {
  final _this = this as HistorySummary;
  return 'HistorySummary(approvedCount: ${_this.approvedCount}, lastDonationDate: ${_this.lastDonationDate}, nextEligibleDate: ${_this.nextEligibleDate}, badges: ${_this.badges})';
}


}

/// @nodoc
abstract mixin class $HistorySummaryCopyWith<$Res>  {
  factory $HistorySummaryCopyWith(HistorySummary value, $Res Function(HistorySummary) _then) = _$HistorySummaryCopyWithImpl;
@useResult
$Res call({
@JsonKey(name: 'approved_count') int approvedCount,@JsonKey(name: 'last_donation_date') String? lastDonationDate,@JsonKey(name: 'next_eligible_date') String? nextEligibleDate, List<String> badges
});




}
/// @nodoc
class _$HistorySummaryCopyWithImpl<$Res>
    implements $HistorySummaryCopyWith<$Res> {
  _$HistorySummaryCopyWithImpl(this._self, this._then);

  final HistorySummary _self;
  final $Res Function(HistorySummary) _then;

/// Create a copy of HistorySummary
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? approvedCount = null,Object? lastDonationDate = freezed,Object? nextEligibleDate = freezed,Object? badges = null,}) {
  return _then(HistorySummary(
approvedCount: null == approvedCount ? _self.approvedCount : approvedCount // ignore: cast_nullable_to_non_nullable
as int,lastDonationDate: freezed == lastDonationDate ? _self.lastDonationDate : lastDonationDate // ignore: cast_nullable_to_non_nullable
as String?,nextEligibleDate: freezed == nextEligibleDate ? _self.nextEligibleDate : nextEligibleDate // ignore: cast_nullable_to_non_nullable
as String?,badges: null == badges ? _self.badges : badges // ignore: cast_nullable_to_non_nullable
as List<String>,
  ));
}

}


/// Adds pattern-matching-related methods to [HistorySummary].
extension HistorySummaryPatterns on HistorySummary {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _HistorySummary value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _HistorySummary() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _HistorySummary value)  $default,){
final _that = this;
switch (_that) {
case _HistorySummary():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _HistorySummary value)?  $default,){
final _that = this;
switch (_that) {
case _HistorySummary() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function(@JsonKey(name: 'approved_count')  int approvedCount, @JsonKey(name: 'last_donation_date')  String? lastDonationDate, @JsonKey(name: 'next_eligible_date')  String? nextEligibleDate,  List<String> badges)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _HistorySummary() when $default != null:
return $default(_that.approvedCount,_that.lastDonationDate,_that.nextEligibleDate,_that.badges);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function(@JsonKey(name: 'approved_count')  int approvedCount, @JsonKey(name: 'last_donation_date')  String? lastDonationDate, @JsonKey(name: 'next_eligible_date')  String? nextEligibleDate,  List<String> badges)  $default,) {final _that = this;
switch (_that) {
case _HistorySummary():
return $default(_that.approvedCount,_that.lastDonationDate,_that.nextEligibleDate,_that.badges);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function(@JsonKey(name: 'approved_count')  int approvedCount, @JsonKey(name: 'last_donation_date')  String? lastDonationDate, @JsonKey(name: 'next_eligible_date')  String? nextEligibleDate,  List<String> badges)?  $default,) {final _that = this;
switch (_that) {
case _HistorySummary() when $default != null:
return $default(_that.approvedCount,_that.lastDonationDate,_that.nextEligibleDate,_that.badges);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _HistorySummary implements HistorySummary {
  const _HistorySummary({@JsonKey(name: 'approved_count') this.approvedCount = 0, @JsonKey(name: 'last_donation_date') this.lastDonationDate, @JsonKey(name: 'next_eligible_date') this.nextEligibleDate,  List<String> badges = const <String>[]}): _badges = badges;
  factory _HistorySummary.fromJson(Map<String, dynamic> json) => _$HistorySummaryFromJson(json);

@override@JsonKey(name: 'approved_count') final  int approvedCount;
@override@JsonKey(name: 'last_donation_date') final  String? lastDonationDate;
@override@JsonKey(name: 'next_eligible_date') final  String? nextEligibleDate;
 final  List<String> _badges;
@override@JsonKey() List<String> get badges {
  if (_badges is EqualUnmodifiableListView) return _badges;
  // ignore: implicit_dynamic_type
  return EqualUnmodifiableListView(_badges);
}


/// Create a copy of HistorySummary
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$HistorySummaryCopyWith<_HistorySummary> get copyWith => __$HistorySummaryCopyWithImpl<_HistorySummary>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$HistorySummaryToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _HistorySummary&&(identical(other.approvedCount, approvedCount) || other.approvedCount == approvedCount)&&(identical(other.lastDonationDate, lastDonationDate) || other.lastDonationDate == lastDonationDate)&&(identical(other.nextEligibleDate, nextEligibleDate) || other.nextEligibleDate == nextEligibleDate)&&const DeepCollectionEquality().equals(other.badges, _badges));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,approvedCount,lastDonationDate,nextEligibleDate,const DeepCollectionEquality().hash(_badges));
}

@override
String toString() {
    return 'HistorySummary(approvedCount: $approvedCount, lastDonationDate: $lastDonationDate, nextEligibleDate: $nextEligibleDate, badges: $badges)';
}


}

/// @nodoc
abstract mixin class _$HistorySummaryCopyWith<$Res> implements $HistorySummaryCopyWith<$Res> {
  factory _$HistorySummaryCopyWith(_HistorySummary value, $Res Function(_HistorySummary) _then) = __$HistorySummaryCopyWithImpl;
@override @useResult
$Res call({
@JsonKey(name: 'approved_count') int approvedCount,@JsonKey(name: 'last_donation_date') String? lastDonationDate,@JsonKey(name: 'next_eligible_date') String? nextEligibleDate, List<String> badges
});




}
/// @nodoc
class __$HistorySummaryCopyWithImpl<$Res>
    implements _$HistorySummaryCopyWith<$Res> {
  __$HistorySummaryCopyWithImpl(this._self, this._then);

  final _HistorySummary _self;
  final $Res Function(_HistorySummary) _then;

/// Create a copy of HistorySummary
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? approvedCount = null,Object? lastDonationDate = freezed,Object? nextEligibleDate = freezed,Object? badges = null,}) {
  return _then(_HistorySummary(
approvedCount: null == approvedCount ? _self.approvedCount : approvedCount // ignore: cast_nullable_to_non_nullable
as int,lastDonationDate: freezed == lastDonationDate ? _self.lastDonationDate : lastDonationDate // ignore: cast_nullable_to_non_nullable
as String?,nextEligibleDate: freezed == nextEligibleDate ? _self.nextEligibleDate : nextEligibleDate // ignore: cast_nullable_to_non_nullable
as String?,badges: null == badges ? _self._badges : badges // ignore: cast_nullable_to_non_nullable
as List<String>,
  ));
}


}


/// @nodoc
mixin _$HistoryItem {

 String get id; String get source; String get date; String get status; String? get venue;@JsonKey(name: 'rejection_reason') String? get rejectionReason;
/// Create a copy of HistoryItem
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$HistoryItemCopyWith<HistoryItem> get copyWith => _$HistoryItemCopyWithImpl<HistoryItem>(this as HistoryItem, _$identity);

  /// Serializes this HistoryItem to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as HistoryItem;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is HistoryItem&&(identical(other.id, _this.id) || other.id == _this.id)&&(identical(other.source, _this.source) || other.source == _this.source)&&(identical(other.date, _this.date) || other.date == _this.date)&&(identical(other.status, _this.status) || other.status == _this.status)&&(identical(other.venue, _this.venue) || other.venue == _this.venue)&&(identical(other.rejectionReason, _this.rejectionReason) || other.rejectionReason == _this.rejectionReason));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as HistoryItem;
  return Object.hash(runtimeType,_this.id,_this.source,_this.date,_this.status,_this.venue,_this.rejectionReason);
}

@override
String toString() {
  final _this = this as HistoryItem;
  return 'HistoryItem(id: ${_this.id}, source: ${_this.source}, date: ${_this.date}, status: ${_this.status}, venue: ${_this.venue}, rejectionReason: ${_this.rejectionReason})';
}


}

/// @nodoc
abstract mixin class $HistoryItemCopyWith<$Res>  {
  factory $HistoryItemCopyWith(HistoryItem value, $Res Function(HistoryItem) _then) = _$HistoryItemCopyWithImpl;
@useResult
$Res call({
 String id, String source, String date, String status, String? venue,@JsonKey(name: 'rejection_reason') String? rejectionReason
});




}
/// @nodoc
class _$HistoryItemCopyWithImpl<$Res>
    implements $HistoryItemCopyWith<$Res> {
  _$HistoryItemCopyWithImpl(this._self, this._then);

  final HistoryItem _self;
  final $Res Function(HistoryItem) _then;

/// Create a copy of HistoryItem
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? id = null,Object? source = null,Object? date = null,Object? status = null,Object? venue = freezed,Object? rejectionReason = freezed,}) {
  return _then(HistoryItem(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as String,source: null == source ? _self.source : source // ignore: cast_nullable_to_non_nullable
as String,date: null == date ? _self.date : date // ignore: cast_nullable_to_non_nullable
as String,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,venue: freezed == venue ? _self.venue : venue // ignore: cast_nullable_to_non_nullable
as String?,rejectionReason: freezed == rejectionReason ? _self.rejectionReason : rejectionReason // ignore: cast_nullable_to_non_nullable
as String?,
  ));
}

}


/// Adds pattern-matching-related methods to [HistoryItem].
extension HistoryItemPatterns on HistoryItem {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _HistoryItem value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _HistoryItem() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _HistoryItem value)  $default,){
final _that = this;
switch (_that) {
case _HistoryItem():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _HistoryItem value)?  $default,){
final _that = this;
switch (_that) {
case _HistoryItem() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function( String id,  String source,  String date,  String status,  String? venue, @JsonKey(name: 'rejection_reason')  String? rejectionReason)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _HistoryItem() when $default != null:
return $default(_that.id,_that.source,_that.date,_that.status,_that.venue,_that.rejectionReason);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function( String id,  String source,  String date,  String status,  String? venue, @JsonKey(name: 'rejection_reason')  String? rejectionReason)  $default,) {final _that = this;
switch (_that) {
case _HistoryItem():
return $default(_that.id,_that.source,_that.date,_that.status,_that.venue,_that.rejectionReason);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function( String id,  String source,  String date,  String status,  String? venue, @JsonKey(name: 'rejection_reason')  String? rejectionReason)?  $default,) {final _that = this;
switch (_that) {
case _HistoryItem() when $default != null:
return $default(_that.id,_that.source,_that.date,_that.status,_that.venue,_that.rejectionReason);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _HistoryItem implements HistoryItem {
  const _HistoryItem({required this.id, required this.source, required this.date, required this.status, this.venue, @JsonKey(name: 'rejection_reason') this.rejectionReason});
  factory _HistoryItem.fromJson(Map<String, dynamic> json) => _$HistoryItemFromJson(json);

@override final  String id;
@override final  String source;
@override final  String date;
@override final  String status;
@override final  String? venue;
@override@JsonKey(name: 'rejection_reason') final  String? rejectionReason;

/// Create a copy of HistoryItem
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$HistoryItemCopyWith<_HistoryItem> get copyWith => __$HistoryItemCopyWithImpl<_HistoryItem>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$HistoryItemToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _HistoryItem&&(identical(other.id, id) || other.id == id)&&(identical(other.source, source) || other.source == source)&&(identical(other.date, date) || other.date == date)&&(identical(other.status, status) || other.status == status)&&(identical(other.venue, venue) || other.venue == venue)&&(identical(other.rejectionReason, rejectionReason) || other.rejectionReason == rejectionReason));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,id,source,date,status,venue,rejectionReason);
}

@override
String toString() {
    return 'HistoryItem(id: $id, source: $source, date: $date, status: $status, venue: $venue, rejectionReason: $rejectionReason)';
}


}

/// @nodoc
abstract mixin class _$HistoryItemCopyWith<$Res> implements $HistoryItemCopyWith<$Res> {
  factory _$HistoryItemCopyWith(_HistoryItem value, $Res Function(_HistoryItem) _then) = __$HistoryItemCopyWithImpl;
@override @useResult
$Res call({
 String id, String source, String date, String status, String? venue,@JsonKey(name: 'rejection_reason') String? rejectionReason
});




}
/// @nodoc
class __$HistoryItemCopyWithImpl<$Res>
    implements _$HistoryItemCopyWith<$Res> {
  __$HistoryItemCopyWithImpl(this._self, this._then);

  final _HistoryItem _self;
  final $Res Function(_HistoryItem) _then;

/// Create a copy of HistoryItem
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? id = null,Object? source = null,Object? date = null,Object? status = null,Object? venue = freezed,Object? rejectionReason = freezed,}) {
  return _then(_HistoryItem(
id: null == id ? _self.id : id // ignore: cast_nullable_to_non_nullable
as String,source: null == source ? _self.source : source // ignore: cast_nullable_to_non_nullable
as String,date: null == date ? _self.date : date // ignore: cast_nullable_to_non_nullable
as String,status: null == status ? _self.status : status // ignore: cast_nullable_to_non_nullable
as String,venue: freezed == venue ? _self.venue : venue // ignore: cast_nullable_to_non_nullable
as String?,rejectionReason: freezed == rejectionReason ? _self.rejectionReason : rejectionReason // ignore: cast_nullable_to_non_nullable
as String?,
  ));
}


}


/// @nodoc
mixin _$DonationHistory {

 HistorySummary get summary; List<HistoryItem> get items;
/// Create a copy of DonationHistory
/// with the given fields replaced by the non-null parameter values.
@JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
$DonationHistoryCopyWith<DonationHistory> get copyWith => _$DonationHistoryCopyWithImpl<DonationHistory>(this as DonationHistory, _$identity);

  /// Serializes this DonationHistory to a JSON map.
  Map<String, dynamic> toJson();


@override
bool operator ==(Object other) {
  final _this = this as DonationHistory;
  return identical(this, other) || (other.runtimeType == runtimeType&&other is DonationHistory&&(identical(other.summary, _this.summary) || other.summary == _this.summary)&&const DeepCollectionEquality().equals(other.items, _this.items));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
  final _this = this as DonationHistory;
  return Object.hash(runtimeType,_this.summary,const DeepCollectionEquality().hash(_this.items));
}

@override
String toString() {
  final _this = this as DonationHistory;
  return 'DonationHistory(summary: ${_this.summary}, items: ${_this.items})';
}


}

/// @nodoc
abstract mixin class $DonationHistoryCopyWith<$Res>  {
  factory $DonationHistoryCopyWith(DonationHistory value, $Res Function(DonationHistory) _then) = _$DonationHistoryCopyWithImpl;
@useResult
$Res call({
 HistorySummary summary, List<HistoryItem> items
});


$HistorySummaryCopyWith<$Res> get summary;

}
/// @nodoc
class _$DonationHistoryCopyWithImpl<$Res>
    implements $DonationHistoryCopyWith<$Res> {
  _$DonationHistoryCopyWithImpl(this._self, this._then);

  final DonationHistory _self;
  final $Res Function(DonationHistory) _then;

/// Create a copy of DonationHistory
/// with the given fields replaced by the non-null parameter values.
@pragma('vm:prefer-inline') @override $Res call({Object? summary = null,Object? items = null,}) {
  return _then(DonationHistory(
summary: null == summary ? _self.summary : summary // ignore: cast_nullable_to_non_nullable
as HistorySummary,items: null == items ? _self.items : items // ignore: cast_nullable_to_non_nullable
as List<HistoryItem>,
  ));
}
/// Create a copy of DonationHistory
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$HistorySummaryCopyWith<$Res> get summary {
  
  return $HistorySummaryCopyWith<$Res>(_self.summary, (value) {
    return _then(_self.copyWith(summary: value));
  });
}
}


/// Adds pattern-matching-related methods to [DonationHistory].
extension DonationHistoryPatterns on DonationHistory {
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

@optionalTypeArgs TResult maybeMap<TResult extends Object?>(TResult Function( _DonationHistory value)?  $default,{required TResult orElse(),}){
final _that = this;
switch (_that) {
case _DonationHistory() when $default != null:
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

@optionalTypeArgs TResult map<TResult extends Object?>(TResult Function( _DonationHistory value)  $default,){
final _that = this;
switch (_that) {
case _DonationHistory():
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

@optionalTypeArgs TResult? mapOrNull<TResult extends Object?>(TResult? Function( _DonationHistory value)?  $default,){
final _that = this;
switch (_that) {
case _DonationHistory() when $default != null:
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

@optionalTypeArgs TResult maybeWhen<TResult extends Object?>(TResult Function( HistorySummary summary,  List<HistoryItem> items)?  $default,{required TResult orElse(),}) {final _that = this;
switch (_that) {
case _DonationHistory() when $default != null:
return $default(_that.summary,_that.items);case _:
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

@optionalTypeArgs TResult when<TResult extends Object?>(TResult Function( HistorySummary summary,  List<HistoryItem> items)  $default,) {final _that = this;
switch (_that) {
case _DonationHistory():
return $default(_that.summary,_that.items);case _:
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

@optionalTypeArgs TResult? whenOrNull<TResult extends Object?>(TResult? Function( HistorySummary summary,  List<HistoryItem> items)?  $default,) {final _that = this;
switch (_that) {
case _DonationHistory() when $default != null:
return $default(_that.summary,_that.items);case _:
  return null;

}
}

}

/// @nodoc
@JsonSerializable()

class _DonationHistory implements DonationHistory {
  const _DonationHistory({required this.summary,  List<HistoryItem> items = const <HistoryItem>[]}): _items = items;
  factory _DonationHistory.fromJson(Map<String, dynamic> json) => _$DonationHistoryFromJson(json);

@override final  HistorySummary summary;
 final  List<HistoryItem> _items;
@override@JsonKey() List<HistoryItem> get items {
  if (_items is EqualUnmodifiableListView) return _items;
  // ignore: implicit_dynamic_type
  return EqualUnmodifiableListView(_items);
}


/// Create a copy of DonationHistory
/// with the given fields replaced by the non-null parameter values.
@override @JsonKey(includeFromJson: false, includeToJson: false)
@pragma('vm:prefer-inline')
_$DonationHistoryCopyWith<_DonationHistory> get copyWith => __$DonationHistoryCopyWithImpl<_DonationHistory>(this, _$identity);

@override
Map<String, dynamic> toJson() {
  return _$DonationHistoryToJson(this, );
}

@override
bool operator ==(Object other) {
    return identical(this, other) || (other.runtimeType == runtimeType&&other is _DonationHistory&&(identical(other.summary, summary) || other.summary == summary)&&const DeepCollectionEquality().equals(other.items, _items));
}

@JsonKey(includeFromJson: false, includeToJson: false)
@override
int get hashCode {
    return Object.hash(runtimeType,summary,const DeepCollectionEquality().hash(_items));
}

@override
String toString() {
    return 'DonationHistory(summary: $summary, items: $items)';
}


}

/// @nodoc
abstract mixin class _$DonationHistoryCopyWith<$Res> implements $DonationHistoryCopyWith<$Res> {
  factory _$DonationHistoryCopyWith(_DonationHistory value, $Res Function(_DonationHistory) _then) = __$DonationHistoryCopyWithImpl;
@override @useResult
$Res call({
 HistorySummary summary, List<HistoryItem> items
});


@override $HistorySummaryCopyWith<$Res> get summary;

}
/// @nodoc
class __$DonationHistoryCopyWithImpl<$Res>
    implements _$DonationHistoryCopyWith<$Res> {
  __$DonationHistoryCopyWithImpl(this._self, this._then);

  final _DonationHistory _self;
  final $Res Function(_DonationHistory) _then;

/// Create a copy of DonationHistory
/// with the given fields replaced by the non-null parameter values.
@override @pragma('vm:prefer-inline') $Res call({Object? summary = null,Object? items = null,}) {
  return _then(_DonationHistory(
summary: null == summary ? _self.summary : summary // ignore: cast_nullable_to_non_nullable
as HistorySummary,items: null == items ? _self._items : items // ignore: cast_nullable_to_non_nullable
as List<HistoryItem>,
  ));
}

/// Create a copy of DonationHistory
/// with the given fields replaced by the non-null parameter values.
@override
@pragma('vm:prefer-inline')
$HistorySummaryCopyWith<$Res> get summary {
  
  return $HistorySummaryCopyWith<$Res>(_self.summary, (value) {
    return _then(_self.copyWith(summary: value));
  });
}
}

// dart format on
