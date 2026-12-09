// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'donation_history.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_HistorySummary _$HistorySummaryFromJson(Map<String, dynamic> json) =>
    _HistorySummary(
      approvedCount: (json['approved_count'] as num?)?.toInt() ?? 0,
      lastDonationDate: json['last_donation_date'] as String?,
      nextEligibleDate: json['next_eligible_date'] as String?,
      badges:
          (json['badges'] as List<dynamic>?)
              ?.map((e) => e as String)
              .toList() ??
          const <String>[],
    );

Map<String, dynamic> _$HistorySummaryToJson(_HistorySummary instance) =>
    <String, dynamic>{
      'approved_count': instance.approvedCount,
      'last_donation_date': instance.lastDonationDate,
      'next_eligible_date': instance.nextEligibleDate,
      'badges': instance.badges,
    };

_HistoryItem _$HistoryItemFromJson(Map<String, dynamic> json) => _HistoryItem(
  id: json['id'] as String,
  source: json['source'] as String,
  date: json['date'] as String,
  status: json['status'] as String,
  venue: json['venue'] as String?,
  rejectionReason: json['rejection_reason'] as String?,
);

Map<String, dynamic> _$HistoryItemToJson(_HistoryItem instance) =>
    <String, dynamic>{
      'id': instance.id,
      'source': instance.source,
      'date': instance.date,
      'status': instance.status,
      'venue': instance.venue,
      'rejection_reason': instance.rejectionReason,
    };

_DonationHistory _$DonationHistoryFromJson(Map<String, dynamic> json) =>
    _DonationHistory(
      summary: HistorySummary.fromJson(json['summary'] as Map<String, dynamic>),
      items:
          (json['items'] as List<dynamic>?)
              ?.map((e) => HistoryItem.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const <HistoryItem>[],
    );

Map<String, dynamic> _$DonationHistoryToJson(_DonationHistory instance) =>
    <String, dynamic>{'summary': instance.summary, 'items': instance.items};
