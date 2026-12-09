import 'package:freezed_annotation/freezed_annotation.dart';

part 'donor_response.freezed.dart';
part 'donor_response.g.dart';

/// Request summary embedded in `/me/responses` items.
@freezed
abstract class RequestSummary with _$RequestSummary {
  const factory RequestSummary({
    required int id,
    required String hospital,
    required String group,
    required int units,
    @Default('normal') String urgency,
    @JsonKey(name: 'required_date') DateTime? requiredDate,
    @Default('open') String status,
  }) = _RequestSummary;

  factory RequestSummary.fromJson(Map<String, dynamic> json) =>
      _$RequestSummaryFromJson(json);
}

/// A donor's response. Status is one of
/// committed, contacted, donated, cancelled, declined, expired.
@freezed
abstract class DonorResponse with _$DonorResponse {
  const factory DonorResponse({
    required int id,
    required String status,
    @JsonKey(name: 'request_id') int? requestId,
    RequestSummary? request,
    @JsonKey(name: 'late_cancel') bool? lateCancel,
    @JsonKey(name: 'created_at') DateTime? createdAt,
    @JsonKey(name: 'status_changed_at') DateTime? statusChangedAt,
  }) = _DonorResponse;

  factory DonorResponse.fromJson(Map<String, dynamic> json) =>
      _$DonorResponseFromJson(json);
}
