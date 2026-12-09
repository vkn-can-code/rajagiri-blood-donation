import 'package:freezed_annotation/freezed_annotation.dart';

part 'app_user.freezed.dart';
part 'app_user.g.dart';

/// Signed-in user as returned by login and `GET /users/me`.
@freezed
abstract class AppUser with _$AppUser {
  const factory AppUser({
    required int id,
    required String name,
    required String email,
    @Default('user') String role,
    @JsonKey(name: 'blood_group') String? bloodGroup,
    String? phone,
    String? department,
    @JsonKey(name: 'last_donation_date') String? lastDonationDate,
    @Default(<String>[]) List<String> badges,
  }) = _AppUser;

  factory AppUser.fromJson(Map<String, dynamic> json) =>
      _$AppUserFromJson(json);
}
