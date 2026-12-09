import 'package:dio/dio.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/history/domain/donation_history.dart';

part 'history_repository.g.dart';

class HistoryRepository {
  HistoryRepository(this._dio);

  final Dio _dio;

  Future<DonationHistory> fetch() => guardApi(() async {
    final res = await _dio.get<Map<String, dynamic>>('/me/history');
    return DonationHistory.fromJson(res.data!);
  });
}

@Riverpod(keepAlive: true)
HistoryRepository historyRepository(Ref ref) =>
    HistoryRepository(ref.watch(apiClientProvider));
