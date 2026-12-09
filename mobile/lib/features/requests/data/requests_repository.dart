import 'package:dio/dio.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/requests/domain/blood_request.dart';
import 'package:rlyfe/features/responses/domain/donor_response.dart';

part 'requests_repository.g.dart';

class RequestsRepository {
  RequestsRepository(this._dio);

  final Dio _dio;

  /// Authenticated list with `my_state` (contract: `GET /requests?mine=1`).
  Future<List<BloodRequest>> list() => guardApi(() async {
    final res = await _dio.get<List<dynamic>>('/requests', queryParameters: {'mine': 1});
    return res.data!
        .map((e) => BloodRequest.fromJson(e as Map<String, dynamic>))
        .toList();
  });

  Future<BloodRequest> detail(int id) => guardApi(() async {
    final res = await _dio.get<Map<String, dynamic>>('/requests/$id');
    return BloodRequest.fromJson(res.data!);
  });

  /// Online-only. `confirm` must be true (contract).
  Future<DonorResponse> respond(int id, {required String message, String? phone}) =>
      guardApi(() async {
        final res = await _dio.post<Map<String, dynamic>>(
          '/requests/$id/respond',
          data: {'confirm': true, 'message': message, 'phone': ?phone},
        );
        return DonorResponse.fromJson(res.data!['response'] as Map<String, dynamic>);
      });

  Future<DonorResponse> cancel(int id, {String? reason}) => guardApi(() async {
    final res = await _dio.post<Map<String, dynamic>>(
      '/requests/$id/response/cancel',
      data: {'reason': ?reason},
    );
    return DonorResponse.fromJson(res.data!['response'] as Map<String, dynamic>);
  });
}

@Riverpod(keepAlive: true)
RequestsRepository requestsRepository(Ref ref) =>
    RequestsRepository(ref.watch(apiClientProvider));
