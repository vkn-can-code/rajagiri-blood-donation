// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'responses_repository.dart';

// **************************************************************************
// RiverpodGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint, type=warning

@ProviderFor(responsesRepository)
final responsesRepositoryProvider = ResponsesRepositoryProvider._();

final class ResponsesRepositoryProvider
    extends
        $FunctionalProvider<
          ResponsesRepository,
          ResponsesRepository,
          ResponsesRepository
        >
    with $Provider<ResponsesRepository> {
  ResponsesRepositoryProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'responsesRepositoryProvider',
        isAutoDispose: false,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$responsesRepositoryHash();

  @$internal
  @override
  $ProviderElement<ResponsesRepository> $createElement(
    $ProviderPointer pointer,
  ) => $ProviderElement(pointer);

  @override
  ResponsesRepository create(Ref ref) {
    return responsesRepository(ref);
  }

  /// {@macro riverpod.override_with_value}
  Override overrideWithValue(ResponsesRepository value) {
    return $ProviderOverride(
      origin: this,
      providerOverride: $SyncValueProvider<ResponsesRepository>(value),
    );
  }
}

String _$responsesRepositoryHash() =>
    r'04545d741c5d2cd2f258259e09e45413683f359e';
