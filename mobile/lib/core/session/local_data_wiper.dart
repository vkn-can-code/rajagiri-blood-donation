import 'package:rlyfe/core/storage/db_key_store.dart';
import 'package:rlyfe/core/storage/token_store.dart';

/// The single place that removes everything the app stored on the device.
/// Used on logout, account switch and revoked session (security-review F11).
class LocalDataWiper {
  LocalDataWiper({
    required TokenStore tokenStore,
    required DbKeyStore dbKeyStore,
    required Future<void> Function() closeDatabase,
    required Future<void> Function() deleteDatabaseFile,
    List<Future<void> Function()> extraSteps = const [],
  }) : _tokens = tokenStore,
       _dbKey = dbKeyStore,
       _close = closeDatabase,
       _deleteFile = deleteDatabaseFile,
       _extra = extraSteps;

  final TokenStore _tokens;
  final DbKeyStore _dbKey;
  final Future<void> Function() _close;
  final Future<void> Function() _deleteFile;
  final List<Future<void> Function()> _extra;

  /// Every step runs even if an earlier one fails; the first error is
  /// rethrown at the end so callers know the wipe was incomplete.
  Future<void> wipeLocalData() async {
    Object? firstError;
    StackTrace? firstStack;
    for (final step in <Future<void> Function()>[
      _tokens.clear,
      _close,
      _deleteFile,
      _dbKey.delete,
      ..._extra,
    ]) {
      try {
        await step();
      } on Object catch (e, s) {
        firstError ??= e;
        firstStack ??= s;
      }
    }
    if (firstError != null) Error.throwWithStackTrace(firstError, firstStack!);
  }
}
