import 'package:dio/dio.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/auth/domain/app_user.dart';
import 'package:rlyfe/features/profile/domain/profile_update.dart';

part 'profile_repository.g.dart';

class ProfileRepository {
  ProfileRepository(this._dio);

  final Dio _dio;

  Future<AppUser> me() => guardApi(() async {
    final res = await _dio.get<Map<String, dynamic>>('/users/me');
    return AppUser.fromJson(res.data!);
  });

  /// Only editable fields are sent; `last_donation_date`, `badges`, `role`
  /// are server-owned.
  Future<AppUser> update(ProfileUpdate update) => guardApi(() async {
    final res = await _dio.put<Map<String, dynamic>>('/users/me', data: update.toJson());
    return AppUser.fromJson(res.data!);
  });
}

@Riverpod(keepAlive: true)
ProfileRepository profileRepository(Ref ref) =>
    ProfileRepository(ref.watch(apiClientProvider));
