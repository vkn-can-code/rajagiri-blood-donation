import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:package_info_plus/package_info_plus.dart';
import 'package:rlyfe/app.dart';
import 'package:rlyfe/core/config/app_config.dart';
import 'package:rlyfe/core/providers.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final info = await PackageInfo.fromPlatform();
  final config = AppConfig.fromEnvironment(appVersion: info.version);
  runApp(
    ProviderScope(
      overrides: [appConfigProvider.overrideWithValue(config)],
      child: const RlyfeApp(),
    ),
  );
}
