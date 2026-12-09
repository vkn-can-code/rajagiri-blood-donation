import 'package:freezed_annotation/freezed_annotation.dart';

part 'blood_request.freezed.dart';
part 'blood_request.g.dart';

/// `my_state.code` values from the contract. Unknown codes map to [unknown]
/// so a newer server never crashes an older app.
enum MyStateCode {
  @JsonValue('can_respond')
  canRespond,
  @JsonValue('responded')
  responded,
  @JsonValue('not_eligible')
  notEligible,
  @JsonValue('closed')
  closed,
  @JsonValue('full')
  full,
  unknown,
}

@freezed
abstract class MyState with _$MyState {
  const factory MyState({
    @JsonKey(unknownEnumValue: MyStateCode.unknown) required MyStateCode code,
    String? reason,
    @JsonKey(name: 'eligible_on') String? eligibleOn,
  }) = _MyState;

  factory MyState.fromJson(Map<String, dynamic> json) =>
      _$MyStateFromJson(json);
}

@freezed
abstract class MyResponseRef with _$MyResponseRef {
  const factory MyResponseRef({
    required int id,
    required String status,
    @JsonKey(name: 'created_at') DateTime? createdAt,
  }) = _MyResponseRef;

  factory MyResponseRef.fromJson(Map<String, dynamic> json) =>
      _$MyResponseRefFromJson(json);
}

/// Request row from `GET /requests` (authenticated) and `GET /requests/:id`.
@freezed
abstract class BloodRequest with _$BloodRequest {
  const factory BloodRequest({
    required int id,
    required String hospital,
    required String group,
    required int units,
    @Default(0) int committed,
    @Default('normal') String urgency,
    @JsonKey(name: 'required_date') DateTime? requiredDate,
    @Default('open') String status,
    @JsonKey(name: 'my_state') MyState? myState,
    @JsonKey(name: 'google_maps_link') String? googleMapsLink,
    @JsonKey(name: 'my_response') MyResponseRef? myResponse,
  }) = _BloodRequest;

  factory BloodRequest.fromJson(Map<String, dynamic> json) =>
      _$BloodRequestFromJson(json);
}
