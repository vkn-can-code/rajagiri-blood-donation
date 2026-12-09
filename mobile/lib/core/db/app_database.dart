import 'dart:convert';
import 'dart:io';

import 'package:drift/drift.dart';
import 'package:drift/native.dart';
import 'package:path/path.dart' as p;
import 'package:path_provider/path_provider.dart';
import 'package:sqlite3/sqlite3.dart' show Database;

part 'app_database.g.dart';

/// Every cache table stores the API DTO as JSON plus `last_updated`, so the
/// UI can show "updated N min ago" and repositories can decide to refetch.
mixin CachedRow on Table {
  TextColumn get payload => text()();
  DateTimeColumn get lastUpdated => dateTime()();
}

@DataClassName('CachedRequestRow')
class CachedRequests extends Table with CachedRow {
  IntColumn get id => integer()();
  @override
  Set<Column> get primaryKey => {id};
}

@DataClassName('CachedHistoryRow')
class CachedHistory extends Table with CachedRow {
  TextColumn get id => text()();
  @override
  Set<Column> get primaryKey => {id};
}

@DataClassName('CachedCertificateRow')
class CachedCertificates extends Table with CachedRow {
  TextColumn get id => text()();
  @override
  Set<Column> get primaryKey => {id};
}

@DataClassName('CachedProfileRow')
class CachedProfile extends Table with CachedRow {
  IntColumn get id => integer()();
  @override
  Set<Column> get primaryKey => {id};
}

/// Keys never written to the cache: health/eligibility data stays server-side
/// (security-review F11, requirements: "no health flags cached").
const healthKeys = <String>{
  'my_state',
  'eligibility',
  'eligible_on',
  'next_eligible_date',
  'deferral',
  'deferrals',
  'health_deferral',
  'health_flags',
  'reason_code',
  'reasons',
  'medical_notes',
};

/// Returns a deep copy of [json] without any [healthKeys].
Object? stripHealthFields(Object? json) {
  if (json is Map) {
    return <String, Object?>{
      for (final e in json.entries)
        if (!healthKeys.contains(e.key)) e.key as String: stripHealthFields(e.value),
    };
  }
  if (json is List) return json.map(stripHealthFields).toList();
  return json;
}

@DriftDatabase(
  tables: [CachedRequests, CachedHistory, CachedCertificates, CachedProfile],
)
class AppDatabase extends _$AppDatabase {
  AppDatabase(super.e);

  static const fileName = 'rlyfe_cache.db';

  @override
  int get schemaVersion => 1;

  /// Encodes [json] for storage after removing health fields.
  static String encodePayload(Map<String, Object?> json) =>
      jsonEncode(stripHealthFields(json));

  Future<void> upsertRequest(int id, Map<String, Object?> json) =>
      into(cachedRequests).insertOnConflictUpdate(
        CachedRequestsCompanion.insert(
          id: Value(id),
          payload: encodePayload(json),
          lastUpdated: DateTime.now(),
        ),
      );

  Future<void> clearAll() => transaction(() async {
    for (final t in allTables) {
      await delete(t).go();
    }
  });
}

/// Applies the SQLCipher key and checks the library really is SQLCipher, so
/// we never silently write an unencrypted cache.
void applySqlCipherKey(Database db, String hexKey) {
  final cipher = db.select('PRAGMA cipher_version;');
  if (cipher.isEmpty || (cipher.first.values.first as String?) == null) {
    throw StateError('SQLCipher is not available; refusing to open cache');
  }
  db
    ..execute("PRAGMA key = \"x'$hexKey'\";")
    // Fails here if the key is wrong.
    ..select('SELECT count(*) FROM sqlite_master;');
}

Future<File> cacheDbFile() async {
  final dir = await getApplicationSupportDirectory();
  return File(p.join(dir.path, AppDatabase.fileName));
}

/// Opens the encrypted on-disk cache.
AppDatabase openEncryptedDatabase(File file, String hexKey) => AppDatabase(
  NativeDatabase.createInBackground(
    file,
    setup: (db) => applySqlCipherKey(db, hexKey),
  ),
);
