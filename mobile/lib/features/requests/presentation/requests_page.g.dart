// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'requests_page.dart';

// **************************************************************************
// RiverpodGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint, type=warning

@ProviderFor(requestsList)
final requestsListProvider = RequestsListProvider._();

final class RequestsListProvider
    extends
        $FunctionalProvider<
          AsyncValue<List<BloodRequest>>,
          List<BloodRequest>,
          FutureOr<List<BloodRequest>>
        >
    with
        $FutureModifier<List<BloodRequest>>,
        $FutureProvider<List<BloodRequest>> {
  RequestsListProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'requestsListProvider',
        isAutoDispose: true,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$requestsListHash();

  @$internal
  @override
  $FutureProviderElement<List<BloodRequest>> $createElement(
    $ProviderPointer pointer,
  ) => $FutureProviderElement(pointer);

  @override
  FutureOr<List<BloodRequest>> create(Ref ref) {
    return requestsList(ref);
  }
}

String _$requestsListHash() => r'8b74234bb6e67f3adb075b408309194c97efa601';
