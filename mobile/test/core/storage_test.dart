import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:drift/native.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:rlyfe/core/db/app_database.dart';
import 'package:rlyfe/core/session/local_data_wiper.dart';
import 'package:rlyfe/core/storage/db_key_store.dart';
import 'package:rlyfe/core/storage/token_store.dart';
import 'package:sqlite3/sqlite3.dart';

void main() {
  group('token store', () {
    test('write/read/clear', () async {
      final s = InMemoryTokenStore();
      await s.write(const AuthTokens(accessToken: 'a', refreshToken: 'r'));
      expect((await s.read())!.refreshToken, 'r');
      await s.clear();
      expect(await s.read(), isNull);
    });

    test('toString never prints tokens', () {
      const t = AuthTokens(accessToken: 'secret-a', refreshToken: 'secret-r');
      expect(t.toString(), isNot(contains('secret')));
    });
  });

  group('db key', () {
    test('64 hex chars, random, stable until deleted', () async {
      expect(generateDbKeyHex(Random(1)), matches(RegExp(r'^[0-9a-f]{64}$')));
      expect(generateDbKeyHex(), isNot(generateDbKeyHex()));
      final ks = InMemoryDbKeyStore();
      final k1 = await ks.getOrCreate();
      expect(await ks.getOrCreate(), k1);
      await ks.delete();
      expect(await ks.getOrCreate(), isNot(k1));
    });
  });

  group('encrypted cache', () {
    late Directory tmp;
    setUp(() => tmp = Directory.systemTemp.createTempSync('rlyfe'));
    tearDown(() => tmp.deleteSync(recursive: true));

    test('is SQLCipher: file unreadable without the key', () async {
      final file = File('${tmp.path}/c.db');
      final key = generateDbKeyHex();
      final db = AppDatabase(
        NativeDatabase(file, setup: (d) => applySqlCipherKey(d, key)),
      );
      await db.upsertRequest(1, {'id': 1, 'hospital': 'H'});
      await db.close();

      // Plain open (no key) cannot read it.
      final raw = sqlite3.open(file.path);
      expect(() => raw.select('SELECT * FROM sqlite_master'), throwsA(isA<SqliteException>()));
      raw.close();
      // Wrong key fails at open.
      final wrong = sqlite3.open(file.path);
      expect(() => applySqlCipherKey(wrong, generateDbKeyHex()), throwsA(isA<SqliteException>()));
      wrong.close();
      // Right key reads it back, with last_updated set.
      final again = AppDatabase(
        NativeDatabase(file, setup: (d) => applySqlCipherKey(d, key)),
      );
      final rows = await again.select(again.cachedRequests).get();
      expect(rows.single.lastUpdated.isBefore(DateTime.now().add(const Duration(seconds: 1))), isTrue);
      await again.clearAll();
      expect(await again.select(again.cachedRequests).get(), isEmpty);
      await again.close();
    });

    test('health fields are never cached', () async {
      final key = generateDbKeyHex();
      final db = AppDatabase(
        NativeDatabase.memory(setup: (d) => applySqlCipherKey(d, key)),
      );
      await db.upsertRequest(5, {
        'id': 5,
        'group': 'O+',
        'my_state': {'code': 'not_eligible', 'reason': 'DEFERRAL'},
        'nested': [
          {'deferral': {'reason_code': 'X'}, 'ok': 1},
        ],
      });
      final row = await db.select(db.cachedRequests).getSingle();
      final json = jsonDecode(row.payload) as Map<String, dynamic>;
      expect(json.keys, isNot(contains('my_state')));
      expect(json['nested'], [
        {'ok': 1},
      ]);
      await db.close();
    });
  });

  test('wipeLocalData clears tokens, db and key, even if a step fails', () async {
    final tokens = InMemoryTokenStore(const AuthTokens(accessToken: 'a', refreshToken: 'r'));
    final keys = InMemoryDbKeyStore();
    final k1 = await keys.getOrCreate();
    final steps = <String>[];
    final wiper = LocalDataWiper(
      tokenStore: tokens,
      dbKeyStore: keys,
      closeDatabase: () async {
        steps.add('close');
        throw StateError('already closed');
      },
      deleteDatabaseFile: () async => steps.add('delete'),
    );
    await expectLater(wiper.wipeLocalData(), throwsStateError);
    expect(await tokens.read(), isNull);
    expect(steps, ['close', 'delete']);
    expect(await keys.getOrCreate(), isNot(k1));
  });
}
