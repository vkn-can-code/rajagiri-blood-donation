import 'package:dio/dio.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/responses/domain/donor_response.dart';

part 'responses_repository.g.dart';

class ResponsesRepository {
  ResponsesRepository(this._dio);

  final Dio _dio;

  Future<List<DonorResponse>> mine() => guardApi(() async {
    final res = await _dio.get<List<dynamic>>('/me/responses');
    return res.data!
        .map((e) => DonorResponse.fromJson(e as Map<String, dynamic>))
        .toList();
  });
}

@Riverpod(keepAlive: true)
ResponsesRepository responsesRepository(Ref ref) =>
    ResponsesRepository(ref.watch(apiClientProvider));
