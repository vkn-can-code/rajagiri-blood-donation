import 'package:freezed_annotation/freezed_annotation.dart';

part 'profile_update.freezed.dart';
part 'profile_update.g.dart';

/// Body of `PUT /users/me`: donor-editable fields only.
@freezed
abstract class ProfileUpdate with _$ProfileUpdate {
  @JsonSerializable(includeIfNull: false)
  const factory ProfileUpdate({
    String? name,
    String? phone,
    String? department,
  }) = _ProfileUpdate;

  factory ProfileUpdate.fromJson(Map<String, dynamic> json) =>
      _$ProfileUpdateFromJson(json);
}
