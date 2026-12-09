// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'providers.dart';

// **************************************************************************
// RiverpodGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint, type=warning
/// Overridden in `main()` with the real config.

@ProviderFor(appConfig)
final appConfigProvider = AppConfigProvider._();

/// Overridden in `main()` with the real config.

final class AppConfigProvider
    extends $FunctionalProvider<AppConfig, AppConfig, AppConfig>
    with $Provider<AppConfig> {
  /// Overridden in `main()` with the real config.
  AppConfigProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'appConfigProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$appConfigHash();

  @$internal
  @override
  $ProviderElement<AppConfig> $createElement($ProviderPointer pointer) =>
      $ProviderElement(pointer);

  @override
  AppConfig create(Ref ref) {
    return appConfig(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(AppConfig value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<AppConfig>(value),
    );
  }
}

String _$appConfigHash() => r'87f9d20a2d92252672162b2ce97547b7b2479239';

@ProviderFor(secureStorage)
final secureStorageProvider = SecureStorageProvider._();

final class SecureStorageProvider
    extends
        $FunctionalProvider<
          FlutterSecureStorage,
          FlutterSecureStorage,
          FlutterSecureStorage
        >
    with $Provider<FlutterSecureStorage> {
  SecureStorageProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'secureStorageProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$secureStorageHash();

  @$internal
  @override
  $ProviderElement<FlutterSecureStorage> $createElement(
    $ProviderPointer pointer,
  ) => $ProviderElement(pointer);

  @override
  FlutterSecureStorage create(Ref ref) {
    return secureStorage(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(FlutterSecureStorage value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<FlutterSecureStorage>(value),
    );
  }
}

String _$secureStorageHash() => r'2b9f4881f6e89e801793f94ab8e650277e523ccc';

@ProviderFor(tokenStore)
final tokenStoreProvider = TokenStoreProvider._();

final class TokenStoreProvider
    extends $FunctionalProvider<TokenStore, TokenStore, TokenStore>
    with $Provider<TokenStore> {
  TokenStoreProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'tokenStoreProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$tokenStoreHash();

  @$internal
  @override
  $ProviderElement<TokenStore> $createElement($ProviderPointer pointer) =>
      $ProviderElement(pointer);

  @override
  TokenStore create(Ref ref) {
    return tokenStore(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(TokenStore value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<TokenStore>(value),
    );
  }
}

String _$tokenStoreHash() => r'1607802c576da2a4ff4dc37b8a4f20543fad9869';

@ProviderFor(dbKeyStore)
final dbKeyStoreProvider = DbKeyStoreProvider._();

final class DbKeyStoreProvider
    extends $FunctionalProvider<DbKeyStore, DbKeyStore, DbKeyStore>
    with $Provider<DbKeyStore> {
  DbKeyStoreProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'dbKeyStoreProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$dbKeyStoreHash();

  @$internal
  @override
  $ProviderElement<DbKeyStore> $createElement($ProviderPointer pointer) =>
      $ProviderElement(pointer);

  @override
  DbKeyStore create(Ref ref) {
    return dbKeyStore(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(DbKeyStore value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<DbKeyStore>(value),
    );
  }
}

String _$dbKeyStoreHash() => r'a3cb76a8883434ccb192c757047d0d10aa46c28f';

@ProviderFor(fixtureLoader)
final fixtureLoaderProvider = FixtureLoaderProvider._();

final class FixtureLoaderProvider
    extends $FunctionalProvider<FixtureLoader, FixtureLoader, FixtureLoader>
    with $Provider<FixtureLoader> {
  FixtureLoaderProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'fixtureLoaderProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$fixtureLoaderHash();

  @$internal
  @override
  $ProviderElement<FixtureLoader> $createElement($ProviderPointer pointer) =>
      $ProviderElement(pointer);

  @override
  FixtureLoader create(Ref ref) {
    return fixtureLoader(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(FixtureLoader value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<FixtureLoader>(value),
    );
  }
}

String _$fixtureLoaderHash() => r'8bd3e6b9e2da9f5fcae88f7d92e84a9dcef3840b';

/// Mock adapter in `API_MODE=mock`, default network adapter otherwise.

@ProviderFor(httpAdapter)
final httpAdapterProvider = HttpAdapterProvider._();

/// Mock adapter in `API_MODE=mock`, default network adapter otherwise.

final class HttpAdapterProvider
    extends
        $FunctionalProvider<
          HttpClientAdapter?,
          HttpClientAdapter?,
          HttpClientAdapter?
        >
    with $Provider<HttpClientAdapter?> {
  /// Mock adapter in `API_MODE=mock`, default network adapter otherwise.
  HttpAdapterProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'httpAdapterProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$httpAdapterHash();

  @$internal
  @override
  $ProviderElement<HttpClientAdapter?> $createElement(
    $ProviderPointer pointer,
  ) => $ProviderElement(pointer);

  @override
  HttpClientAdapter? create(Ref ref) {
    return httpAdapter(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(HttpClientAdapter? value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<HttpClientAdapter?>(value),
    );
  }
}

String _$httpAdapterHash() => r'd12234981064acb6f8d53f8bd0a25fff2cfaf930';

@ProviderFor(apiClient)
final apiClientProvider = ApiClientProvider._();

final class ApiClientProvider extends $FunctionalProvider<Dio, Dio, Dio>
    with $Provider<Dio> {
  ApiClientProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'apiClientProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$apiClientHash();

  @$internal
  @override
  $ProviderElement<Dio> $createElement($ProviderPointer pointer) =>
      $ProviderElement(pointer);

  @override
  Dio create(Ref ref) {
    return apiClient(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(Dio value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<Dio>(value),
    );
  }
}

String _$apiClientHash() => r'63a2d3fb5c0f05fbfc8f499bd667da5791246a69';

/// Opens the encrypted cache on first use.

@ProviderFor(appDatabase)
final appDatabaseProvider = AppDatabaseProvider._();

/// Opens the encrypted cache on first use.

final class AppDatabaseProvider
    extends
        $FunctionalProvider<
          AsyncValue<AppDatabase>,
          AppDatabase,
          FutureOr<AppDatabase>
        >
    with $FutureModifier<AppDatabase>, $FutureProvider<AppDatabase> {
  /// Opens the encrypted cache on first use.
  AppDatabaseProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'appDatabaseProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$appDatabaseHash();

  @$internal
  @override
  $FutureProviderElement<AppDatabase> $createElement(
    $ProviderPointer pointer,
  ) => $FutureProviderElement(pointer);

  @override
  FutureOr<AppDatabase> create(Ref ref) {
    return appDatabase(ref);
  }
}

String _$appDatabaseHash() => r'0c514d0e6250d09658b80b8593613e888d36a64d';

@ProviderFor(localDataWiper)
final localDataWiperProvider = LocalDataWiperProvider._();

final class LocalDataWiperProvider
    extends $FunctionalProvider<LocalDataWiper, LocalDataWiper, LocalDataWiper>
    with $Provider<LocalDataWiper> {
  LocalDataWiperProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'localDataWiperProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$localDataWiperHash();

  @$internal
  @override
  $ProviderElement<LocalDataWiper> $createElement($ProviderPointer pointer) =>
      $ProviderElement(pointer);

  @override
  LocalDataWiper create(Ref ref) {
    return localDataWiper(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(LocalDataWiper value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<LocalDataWiper>(value),
    );
  }
}

String _$localDataWiperHash() => r'9ef8d8a912507329670ee6658cfec0d82ded826a';
