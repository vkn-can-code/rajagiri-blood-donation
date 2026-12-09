import 'package:dio/dio.dart';
import 'package:flutter/services.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/config/app_config.dart';
import 'package:rlyfe/core/db/app_database.dart';
import 'package:rlyfe/core/network/api_client.dart';
import 'package:rlyfe/core/network/mock_api_adapter.dart';
import 'package:rlyfe/core/session/local_data_wiper.dart';
import 'package:rlyfe/core/storage/db_key_store.dart';
import 'package:rlyfe/core/storage/token_store.dart';
import 'package:rlyfe/features/auth/presentation/auth_controller.dart';

part 'providers.g.dart';

/// Overridden in `main()` with the real config.
@Riverpod(keepAlive: true)
AppConfig appConfig(Ref ref) => AppConfig.fromEnvironment();

@Riverpod(keepAlive: true)
FlutterSecureStorage secureStorage(Ref ref) => createSecureStorage();

@Riverpod(keepAlive: true)
TokenStore tokenStore(Ref ref) => SecureTokenStore(ref.watch(secureStorageProvider));

@Riverpod(keepAlive: true)
DbKeyStore dbKeyStore(Ref ref) => SecureDbKeyStore(ref.watch(secureStorageProvider));

@Riverpod(keepAlive: true)
FixtureLoader fixtureLoader(Ref ref) =>
    (name) => rootBundle.loadString('assets/mock/$name');

/// Mock adapter in `API_MODE=mock`, default network adapter otherwise.
@Riverpod(keepAlive: true)
HttpClientAdapter? httpAdapter(Ref ref) => ref.watch(appConfigProvider).isMock
    ? MockApiAdapter(
        loader: ref.watch(fixtureLoaderProvider),
        latency: const Duration(milliseconds: 250),
      )
    : null;

@Riverpod(keepAlive: true)
Dio apiClient(Ref ref) {
  final config = ref.watch(appConfigProvider);
  return buildApiClient(
    baseUrl: config.apiBaseUrl,
    appVersion: config.appVersion,
    tokenStore: ref.watch(tokenStoreProvider),
    adapter: ref.watch(httpAdapterProvider),
    onSessionExpired: () =>
        ref.read(authControllerProvider.notifier).onSessionRevoked(),
  );
}

/// Opens the encrypted cache on first use.
@Riverpod(keepAlive: true)
Future<AppDatabase> appDatabase(Ref ref) async {
  final key = await ref.watch(dbKeyStoreProvider).getOrCreate();
  // Closed explicitly by [LocalDataWiper] before the file is deleted.
  return openEncryptedDatabase(await cacheDbFile(), key);
}

@Riverpod(keepAlive: true)
LocalDataWiper localDataWiper(Ref ref) => LocalDataWiper(
  tokenStore: ref.watch(tokenStoreProvider),
  dbKeyStore: ref.watch(dbKeyStoreProvider),
  closeDatabase: () async {
    // Close the open handle (if any); the next read opens a fresh file/key.
    final open = ref.read(appDatabaseProvider).value;
    ref.invalidate(appDatabaseProvider);
    await open?.close();
  },
  deleteDatabaseFile: () async {
    final file = await cacheDbFile();
    if (file.existsSync()) await file.delete();
  },
);
