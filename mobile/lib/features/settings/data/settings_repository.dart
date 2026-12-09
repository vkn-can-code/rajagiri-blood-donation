import 'package:dio/dio.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/settings/domain/notification_preferences.dart';

part 'settings_repository.g.dart';

class SettingsRepository {
  SettingsRepository(this._dio);

  final Dio _dio;

  static const _path = '/me/notification-preferences';

  Future<NotificationPreferences> fetch() => guardApi(() async {
    final res = await _dio.get<Map<String, dynamic>>(_path);
    return NotificationPreferences.fromJson(res.data!);
  });

  Future<NotificationPreferences> update(NotificationPreferences prefs) =>
      guardApi(() async {
        final res = await _dio.put<Map<String, dynamic>>(_path, data: prefs.toJson());
        return NotificationPreferences.fromJson(res.data!);
      });
}

@Riverpod(keepAlive: true)
SettingsRepository settingsRepository(Ref ref) =>
    SettingsRepository(ref.watch(apiClientProvider));
