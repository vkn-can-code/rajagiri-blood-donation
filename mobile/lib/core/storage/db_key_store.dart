import 'dart:math';

import 'package:flutter_secure_storage/flutter_secure_storage.dart';

/// Holds the SQLCipher key for the offline cache. The key is 32 random bytes,
/// generated on first use and kept only in secure storage.
abstract interface class DbKeyStore {
  /// Returns the key as 64 hex chars, creating it if missing.
  Future<String> getOrCreate();
  Future<void> delete();
}

String generateDbKeyHex([Random? random]) {
  final rnd = random ?? Random.secure();
  final buf = StringBuffer();
  for (var i = 0; i < 32; i++) {
    buf.write(rnd.nextInt(256).toRadixString(16).padLeft(2, '0'));
  }
  return buf.toString();
}

class SecureDbKeyStore implements DbKeyStore {
  SecureDbKeyStore(this._storage);

  static const _key = 'cache.db_key';
  final FlutterSecureStorage _storage;

  @override
  Future<String> getOrCreate() async {
    final existing = await _storage.read(key: _key);
    if (existing != null && existing.length == 64) return existing;
    final created = generateDbKeyHex();
    await _storage.write(key: _key, value: created);
    return created;
  }

  @override
  Future<void> delete() => _storage.delete(key: _key);
}

class InMemoryDbKeyStore implements DbKeyStore {
  String? _value;

  @override
  Future<String> getOrCreate() async => _value ??= generateDbKeyHex();

  @override
  Future<void> delete() async => _value = null;
}
