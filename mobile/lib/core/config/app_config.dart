import 'package:flutter/foundation.dart';

/// Build flavor. Selected with `--dart-define=FLAVOR=dev|staging|prod`
/// (and the matching `--flavor` for native ids/resources).
enum Flavor { dev, staging, prod }

/// Where API calls go. `mock` serves JSON fixtures from `assets/mock/`;
/// `live` talks to [AppConfig.apiBaseUrl].
enum ApiMode { mock, live }

/// Compile-time configuration, read from `--dart-define` values.
@immutable
class AppConfig {
  const AppConfig({
    required this.flavor,
    required this.apiMode,
    required this.apiBaseUrl,
    required this.appVersion,
  });

  /// Reads the `--dart-define` values. Defaults are safe for local work:
  /// dev flavor, mock API.
  factory AppConfig.fromEnvironment({String appVersion = '0.0.0'}) {
    const flavorName = String.fromEnvironment('FLAVOR', defaultValue: 'dev');
    const modeName = String.fromEnvironment('API_MODE', defaultValue: 'mock');
    const baseUrl = String.fromEnvironment('API_BASE_URL');
    final flavor = Flavor.values.firstWhere(
      (f) => f.name == flavorName,
      orElse: () => Flavor.dev,
    );
    const mode = modeName == 'live' ? ApiMode.live : ApiMode.mock;
    return AppConfig(
      flavor: flavor,
      apiMode: mode,
      apiBaseUrl: baseUrl.isNotEmpty ? baseUrl : defaultBaseUrl(flavor),
      appVersion: appVersion,
    );
  }

  /// Per-flavor default API base URL when `API_BASE_URL` is not given.
  static String defaultBaseUrl(Flavor flavor) => switch (flavor) {
    // Android emulator reaches the host machine on 10.0.2.2.
    Flavor.dev => 'http://10.0.2.2:5000/api',
    Flavor.staging => 'https://staging-api.rlyfe.rajagiri.edu/api',
    Flavor.prod => 'https://api.rlyfe.rajagiri.edu/api',
  };

  final Flavor flavor;
  final ApiMode apiMode;
  final String apiBaseUrl;
  final String appVersion;

  bool get isMock => apiMode == ApiMode.mock;

  AppConfig copyWith({ApiMode? apiMode, String? apiBaseUrl}) => AppConfig(
    flavor: flavor,
    apiMode: apiMode ?? this.apiMode,
    apiBaseUrl: apiBaseUrl ?? this.apiBaseUrl,
    appVersion: appVersion,
  );
}
