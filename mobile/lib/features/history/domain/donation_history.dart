import 'package:freezed_annotation/freezed_annotation.dart';

part 'donation_history.freezed.dart';
part 'donation_history.g.dart';

@freezed
abstract class HistorySummary with _$HistorySummary {
  const factory HistorySummary({
    @JsonKey(name: 'approved_count') @Default(0) int approvedCount,
    @JsonKey(name: 'last_donation_date') String? lastDonationDate,
    @JsonKey(name: 'next_eligible_date') String? nextEligibleDate,
    @Default(<String>[]) List<String> badges,
  }) = _HistorySummary;

  factory HistorySummary.fromJson(Map<String, dynamic> json) =>
      _$HistorySummaryFromJson(json);
}

/// One donation. `source` is camp | request | external.
@freezed
abstract class HistoryItem with _$HistoryItem {
  const factory HistoryItem({
    required String id,
    required String source,
    required String date,
    required String status,
    String? venue,
    @JsonKey(name: 'rejection_reason') String? rejectionReason,
  }) = _HistoryItem;

  factory HistoryItem.fromJson(Map<String, dynamic> json) =>
      _$HistoryItemFromJson(json);
}

/// `GET /me/history` → `{summary, items[]}`.
@freezed
abstract class DonationHistory with _$DonationHistory {
  const factory DonationHistory({
    required HistorySummary summary,
    @Default(<HistoryItem>[]) List<HistoryItem> items,
  }) = _DonationHistory;

  factory DonationHistory.fromJson(Map<String, dynamic> json) =>
      _$DonationHistoryFromJson(json);
}
