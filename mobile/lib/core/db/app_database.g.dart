// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'app_database.dart';

// ignore_for_file: type=lint
class $CachedRequestsTable extends CachedRequests
    with TableInfo<$CachedRequestsTable, CachedRequestRow> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $CachedRequestsTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _payloadMeta = const VerificationMeta(
    'payload',
  );
  @override
  late final GeneratedColumn<String> payload = GeneratedColumn<String>(
    'payload',
    aliasedName,
    false,
    type: DriftSqlType.string,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _lastUpdatedMeta = const VerificationMeta(
    'lastUpdated',
  );
  @override
  late final GeneratedColumn<DateTime> lastUpdated = GeneratedColumn<DateTime>(
    'last_updated',
    aliasedName,
    false,
    type: DriftSqlType.dateTime,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<int> id = GeneratedColumn<int>(
    'id',
    aliasedName,
    false,
    type: DriftSqlType.int,
    requiredDuringInsert: false,
  );
  @override
  List<GeneratedColumn> get $columns => [payload, lastUpdated, id];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'cached_requests';
  @override
  VerificationContext validateIntegrity(
    Insertable<CachedRequestRow> instance, {
    bool isInserting = false,
  }) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('payload')) {
      context.handle(
        _payloadMeta,
        payload.isAcceptableOrUnknown(data['payload']!, _payloadMeta),
      );
    } else if (isInserting) {
      context.missing(_payloadMeta);
    }
    if (data.containsKey('last_updated')) {
      context.handle(
        _lastUpdatedMeta,
        lastUpdated.isAcceptableOrUnknown(
          data['last_updated']!,
          _lastUpdatedMeta,
        ),
      );
    } else if (isInserting) {
      context.missing(_lastUpdatedMeta);
    }
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  CachedRequestRow map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return CachedRequestRow(
      payload: attachedDatabase.typeMapping.read(
        DriftSqlType.string,
        data['${effectivePrefix}payload'],
      )!,
      lastUpdated: attachedDatabase.typeMapping.read(
        DriftSqlType.dateTime,
        data['${effectivePrefix}last_updated'],
      )!,
      id: attachedDatabase.typeMapping.read(
        DriftSqlType.int,
        data['${effectivePrefix}id'],
      )!,
    );
  }

  @override
  $CachedRequestsTable createAlias(String alias) {
    return $CachedRequestsTable(attachedDatabase, alias);
  }
}

class CachedRequestRow extends DataClass
    implements Insertable<CachedRequestRow> {
  final String payload;
  final DateTime lastUpdated;
  final int id;
  const CachedRequestRow({
    required this.payload,
    required this.lastUpdated,
    required this.id,
  });
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['payload'] = Variable<String>(payload);
    map['last_updated'] = Variable<DateTime>(lastUpdated);
    map['id'] = Variable<int>(id);
    return map;
  }

  CachedRequestsCompanion toCompanion(bool nullToAbsent) {
    return CachedRequestsCompanion(
      payload: Value(payload),
      lastUpdated: Value(lastUpdated),
      id: Value(id),
    );
  }

  factory CachedRequestRow.fromJson(
    Map<String, dynamic> json, {
    ValueSerializer? serializer,
  }) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return CachedRequestRow(
      payload: serializer.fromJson<String>(json['payload']),
      lastUpdated: serializer.fromJson<DateTime>(json['lastUpdated']),
      id: serializer.fromJson<int>(json['id']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'payload': serializer.toJson<String>(payload),
      'lastUpdated': serializer.toJson<DateTime>(lastUpdated),
      'id': serializer.toJson<int>(id),
    };
  }

  CachedRequestRow copyWith({
    String? payload,
    DateTime? lastUpdated,
    int? id,
  }) => CachedRequestRow(
    payload: payload ?? this.payload,
    lastUpdated: lastUpdated ?? this.lastUpdated,
    id: id ?? this.id,
  );
  CachedRequestRow copyWithCompanion(CachedRequestsCompanion data) {
    return CachedRequestRow(
      payload: data.payload.present ? data.payload.value : this.payload,
      lastUpdated: data.lastUpdated.present
          ? data.lastUpdated.value
          : this.lastUpdated,
      id: data.id.present ? data.id.value : this.id,
    );
  }

  @override
  String toString() {
    return (StringBuffer('CachedRequestRow(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(payload, lastUpdated, id);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is CachedRequestRow &&
          other.payload == this.payload &&
          other.lastUpdated == this.lastUpdated &&
          other.id == this.id);
}

class CachedRequestsCompanion extends UpdateCompanion<CachedRequestRow> {
  final Value<String> payload;
  final Value<DateTime> lastUpdated;
  final Value<int> id;
  const CachedRequestsCompanion({
    this.payload = const Value.absent(),
    this.lastUpdated = const Value.absent(),
    this.id = const Value.absent(),
  });
  CachedRequestsCompanion.insert({
    required String payload,
    required DateTime lastUpdated,
    this.id = const Value.absent(),
  }) : payload = Value(payload),
       lastUpdated = Value(lastUpdated);
  static Insertable<CachedRequestRow> custom({
    Expression<String>? payload,
    Expression<DateTime>? lastUpdated,
    Expression<int>? id,
  }) {
    return RawValuesInsertable({
      if (payload != null) 'payload': payload,
      if (lastUpdated != null) 'last_updated': lastUpdated,
      if (id != null) 'id': id,
    });
  }

  CachedRequestsCompanion copyWith({
    Value<String>? payload,
    Value<DateTime>? lastUpdated,
    Value<int>? id,
  }) {
    return CachedRequestsCompanion(
      payload: payload ?? this.payload,
      lastUpdated: lastUpdated ?? this.lastUpdated,
      id: id ?? this.id,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (payload.present) {
      map['payload'] = Variable<String>(payload.value);
    }
    if (lastUpdated.present) {
      map['last_updated'] = Variable<DateTime>(lastUpdated.value);
    }
    if (id.present) {
      map['id'] = Variable<int>(id.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('CachedRequestsCompanion(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id')
          ..write(')'))
        .toString();
  }
}

class $CachedHistoryTable extends CachedHistory
    with TableInfo<$CachedHistoryTable, CachedHistoryRow> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $CachedHistoryTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _payloadMeta = const VerificationMeta(
    'payload',
  );
  @override
  late final GeneratedColumn<String> payload = GeneratedColumn<String>(
    'payload',
    aliasedName,
    false,
    type: DriftSqlType.string,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _lastUpdatedMeta = const VerificationMeta(
    'lastUpdated',
  );
  @override
  late final GeneratedColumn<DateTime> lastUpdated = GeneratedColumn<DateTime>(
    'last_updated',
    aliasedName,
    false,
    type: DriftSqlType.dateTime,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
    'id',
    aliasedName,
    false,
    type: DriftSqlType.string,
    requiredDuringInsert: true,
  );
  @override
  List<GeneratedColumn> get $columns => [payload, lastUpdated, id];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'cached_history';
  @override
  VerificationContext validateIntegrity(
    Insertable<CachedHistoryRow> instance, {
    bool isInserting = false,
  }) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('payload')) {
      context.handle(
        _payloadMeta,
        payload.isAcceptableOrUnknown(data['payload']!, _payloadMeta),
      );
    } else if (isInserting) {
      context.missing(_payloadMeta);
    }
    if (data.containsKey('last_updated')) {
      context.handle(
        _lastUpdatedMeta,
        lastUpdated.isAcceptableOrUnknown(
          data['last_updated']!,
          _lastUpdatedMeta,
        ),
      );
    } else if (isInserting) {
      context.missing(_lastUpdatedMeta);
    }
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  CachedHistoryRow map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return CachedHistoryRow(
      payload: attachedDatabase.typeMapping.read(
        DriftSqlType.string,
        data['${effectivePrefix}payload'],
      )!,
      lastUpdated: attachedDatabase.typeMapping.read(
        DriftSqlType.dateTime,
        data['${effectivePrefix}last_updated'],
      )!,
      id: attachedDatabase.typeMapping.read(
        DriftSqlType.string,
        data['${effectivePrefix}id'],
      )!,
    );
  }

  @override
  $CachedHistoryTable createAlias(String alias) {
    return $CachedHistoryTable(attachedDatabase, alias);
  }
}

class CachedHistoryRow extends DataClass
    implements Insertable<CachedHistoryRow> {
  final String payload;
  final DateTime lastUpdated;
  final String id;
  const CachedHistoryRow({
    required this.payload,
    required this.lastUpdated,
    required this.id,
  });
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['payload'] = Variable<String>(payload);
    map['last_updated'] = Variable<DateTime>(lastUpdated);
    map['id'] = Variable<String>(id);
    return map;
  }

  CachedHistoryCompanion toCompanion(bool nullToAbsent) {
    return CachedHistoryCompanion(
      payload: Value(payload),
      lastUpdated: Value(lastUpdated),
      id: Value(id),
    );
  }

  factory CachedHistoryRow.fromJson(
    Map<String, dynamic> json, {
    ValueSerializer? serializer,
  }) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return CachedHistoryRow(
      payload: serializer.fromJson<String>(json['payload']),
      lastUpdated: serializer.fromJson<DateTime>(json['lastUpdated']),
      id: serializer.fromJson<String>(json['id']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'payload': serializer.toJson<String>(payload),
      'lastUpdated': serializer.toJson<DateTime>(lastUpdated),
      'id': serializer.toJson<String>(id),
    };
  }

  CachedHistoryRow copyWith({
    String? payload,
    DateTime? lastUpdated,
    String? id,
  }) => CachedHistoryRow(
    payload: payload ?? this.payload,
    lastUpdated: lastUpdated ?? this.lastUpdated,
    id: id ?? this.id,
  );
  CachedHistoryRow copyWithCompanion(CachedHistoryCompanion data) {
    return CachedHistoryRow(
      payload: data.payload.present ? data.payload.value : this.payload,
      lastUpdated: data.lastUpdated.present
          ? data.lastUpdated.value
          : this.lastUpdated,
      id: data.id.present ? data.id.value : this.id,
    );
  }

  @override
  String toString() {
    return (StringBuffer('CachedHistoryRow(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(payload, lastUpdated, id);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is CachedHistoryRow &&
          other.payload == this.payload &&
          other.lastUpdated == this.lastUpdated &&
          other.id == this.id);
}

class CachedHistoryCompanion extends UpdateCompanion<CachedHistoryRow> {
  final Value<String> payload;
  final Value<DateTime> lastUpdated;
  final Value<String> id;
  final Value<int> rowid;
  const CachedHistoryCompanion({
    this.payload = const Value.absent(),
    this.lastUpdated = const Value.absent(),
    this.id = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  CachedHistoryCompanion.insert({
    required String payload,
    required DateTime lastUpdated,
    required String id,
    this.rowid = const Value.absent(),
  }) : payload = Value(payload),
       lastUpdated = Value(lastUpdated),
       id = Value(id);
  static Insertable<CachedHistoryRow> custom({
    Expression<String>? payload,
    Expression<DateTime>? lastUpdated,
    Expression<String>? id,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (payload != null) 'payload': payload,
      if (lastUpdated != null) 'last_updated': lastUpdated,
      if (id != null) 'id': id,
      if (rowid != null) 'rowid': rowid,
    });
  }

  CachedHistoryCompanion copyWith({
    Value<String>? payload,
    Value<DateTime>? lastUpdated,
    Value<String>? id,
    Value<int>? rowid,
  }) {
    return CachedHistoryCompanion(
      payload: payload ?? this.payload,
      lastUpdated: lastUpdated ?? this.lastUpdated,
      id: id ?? this.id,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (payload.present) {
      map['payload'] = Variable<String>(payload.value);
    }
    if (lastUpdated.present) {
      map['last_updated'] = Variable<DateTime>(lastUpdated.value);
    }
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('CachedHistoryCompanion(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $CachedCertificatesTable extends CachedCertificates
    with TableInfo<$CachedCertificatesTable, CachedCertificateRow> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $CachedCertificatesTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _payloadMeta = const VerificationMeta(
    'payload',
  );
  @override
  late final GeneratedColumn<String> payload = GeneratedColumn<String>(
    'payload',
    aliasedName,
    false,
    type: DriftSqlType.string,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _lastUpdatedMeta = const VerificationMeta(
    'lastUpdated',
  );
  @override
  late final GeneratedColumn<DateTime> lastUpdated = GeneratedColumn<DateTime>(
    'last_updated',
    aliasedName,
    false,
    type: DriftSqlType.dateTime,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<String> id = GeneratedColumn<String>(
    'id',
    aliasedName,
    false,
    type: DriftSqlType.string,
    requiredDuringInsert: true,
  );
  @override
  List<GeneratedColumn> get $columns => [payload, lastUpdated, id];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'cached_certificates';
  @override
  VerificationContext validateIntegrity(
    Insertable<CachedCertificateRow> instance, {
    bool isInserting = false,
  }) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('payload')) {
      context.handle(
        _payloadMeta,
        payload.isAcceptableOrUnknown(data['payload']!, _payloadMeta),
      );
    } else if (isInserting) {
      context.missing(_payloadMeta);
    }
    if (data.containsKey('last_updated')) {
      context.handle(
        _lastUpdatedMeta,
        lastUpdated.isAcceptableOrUnknown(
          data['last_updated']!,
          _lastUpdatedMeta,
        ),
      );
    } else if (isInserting) {
      context.missing(_lastUpdatedMeta);
    }
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    } else if (isInserting) {
      context.missing(_idMeta);
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  CachedCertificateRow map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return CachedCertificateRow(
      payload: attachedDatabase.typeMapping.read(
        DriftSqlType.string,
        data['${effectivePrefix}payload'],
      )!,
      lastUpdated: attachedDatabase.typeMapping.read(
        DriftSqlType.dateTime,
        data['${effectivePrefix}last_updated'],
      )!,
      id: attachedDatabase.typeMapping.read(
        DriftSqlType.string,
        data['${effectivePrefix}id'],
      )!,
    );
  }

  @override
  $CachedCertificatesTable createAlias(String alias) {
    return $CachedCertificatesTable(attachedDatabase, alias);
  }
}

class CachedCertificateRow extends DataClass
    implements Insertable<CachedCertificateRow> {
  final String payload;
  final DateTime lastUpdated;
  final String id;
  const CachedCertificateRow({
    required this.payload,
    required this.lastUpdated,
    required this.id,
  });
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['payload'] = Variable<String>(payload);
    map['last_updated'] = Variable<DateTime>(lastUpdated);
    map['id'] = Variable<String>(id);
    return map;
  }

  CachedCertificatesCompanion toCompanion(bool nullToAbsent) {
    return CachedCertificatesCompanion(
      payload: Value(payload),
      lastUpdated: Value(lastUpdated),
      id: Value(id),
    );
  }

  factory CachedCertificateRow.fromJson(
    Map<String, dynamic> json, {
    ValueSerializer? serializer,
  }) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return CachedCertificateRow(
      payload: serializer.fromJson<String>(json['payload']),
      lastUpdated: serializer.fromJson<DateTime>(json['lastUpdated']),
      id: serializer.fromJson<String>(json['id']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'payload': serializer.toJson<String>(payload),
      'lastUpdated': serializer.toJson<DateTime>(lastUpdated),
      'id': serializer.toJson<String>(id),
    };
  }

  CachedCertificateRow copyWith({
    String? payload,
    DateTime? lastUpdated,
    String? id,
  }) => CachedCertificateRow(
    payload: payload ?? this.payload,
    lastUpdated: lastUpdated ?? this.lastUpdated,
    id: id ?? this.id,
  );
  CachedCertificateRow copyWithCompanion(CachedCertificatesCompanion data) {
    return CachedCertificateRow(
      payload: data.payload.present ? data.payload.value : this.payload,
      lastUpdated: data.lastUpdated.present
          ? data.lastUpdated.value
          : this.lastUpdated,
      id: data.id.present ? data.id.value : this.id,
    );
  }

  @override
  String toString() {
    return (StringBuffer('CachedCertificateRow(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(payload, lastUpdated, id);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is CachedCertificateRow &&
          other.payload == this.payload &&
          other.lastUpdated == this.lastUpdated &&
          other.id == this.id);
}

class CachedCertificatesCompanion
    extends UpdateCompanion<CachedCertificateRow> {
  final Value<String> payload;
  final Value<DateTime> lastUpdated;
  final Value<String> id;
  final Value<int> rowid;
  const CachedCertificatesCompanion({
    this.payload = const Value.absent(),
    this.lastUpdated = const Value.absent(),
    this.id = const Value.absent(),
    this.rowid = const Value.absent(),
  });
  CachedCertificatesCompanion.insert({
    required String payload,
    required DateTime lastUpdated,
    required String id,
    this.rowid = const Value.absent(),
  }) : payload = Value(payload),
       lastUpdated = Value(lastUpdated),
       id = Value(id);
  static Insertable<CachedCertificateRow> custom({
    Expression<String>? payload,
    Expression<DateTime>? lastUpdated,
    Expression<String>? id,
    Expression<int>? rowid,
  }) {
    return RawValuesInsertable({
      if (payload != null) 'payload': payload,
      if (lastUpdated != null) 'last_updated': lastUpdated,
      if (id != null) 'id': id,
      if (rowid != null) 'rowid': rowid,
    });
  }

  CachedCertificatesCompanion copyWith({
    Value<String>? payload,
    Value<DateTime>? lastUpdated,
    Value<String>? id,
    Value<int>? rowid,
  }) {
    return CachedCertificatesCompanion(
      payload: payload ?? this.payload,
      lastUpdated: lastUpdated ?? this.lastUpdated,
      id: id ?? this.id,
      rowid: rowid ?? this.rowid,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (payload.present) {
      map['payload'] = Variable<String>(payload.value);
    }
    if (lastUpdated.present) {
      map['last_updated'] = Variable<DateTime>(lastUpdated.value);
    }
    if (id.present) {
      map['id'] = Variable<String>(id.value);
    }
    if (rowid.present) {
      map['rowid'] = Variable<int>(rowid.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('CachedCertificatesCompanion(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id, ')
          ..write('rowid: $rowid')
          ..write(')'))
        .toString();
  }
}

class $CachedProfileTable extends CachedProfile
    with TableInfo<$CachedProfileTable, CachedProfileRow> {
  @override
  final GeneratedDatabase attachedDatabase;
  final String? _alias;
  $CachedProfileTable(this.attachedDatabase, [this._alias]);
  static const VerificationMeta _payloadMeta = const VerificationMeta(
    'payload',
  );
  @override
  late final GeneratedColumn<String> payload = GeneratedColumn<String>(
    'payload',
    aliasedName,
    false,
    type: DriftSqlType.string,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _lastUpdatedMeta = const VerificationMeta(
    'lastUpdated',
  );
  @override
  late final GeneratedColumn<DateTime> lastUpdated = GeneratedColumn<DateTime>(
    'last_updated',
    aliasedName,
    false,
    type: DriftSqlType.dateTime,
    requiredDuringInsert: true,
  );
  static const VerificationMeta _idMeta = const VerificationMeta('id');
  @override
  late final GeneratedColumn<int> id = GeneratedColumn<int>(
    'id',
    aliasedName,
    false,
    type: DriftSqlType.int,
    requiredDuringInsert: false,
  );
  @override
  List<GeneratedColumn> get $columns => [payload, lastUpdated, id];
  @override
  String get aliasedName => _alias ?? actualTableName;
  @override
  String get actualTableName => $name;
  static const String $name = 'cached_profile';
  @override
  VerificationContext validateIntegrity(
    Insertable<CachedProfileRow> instance, {
    bool isInserting = false,
  }) {
    final context = VerificationContext();
    final data = instance.toColumns(true);
    if (data.containsKey('payload')) {
      context.handle(
        _payloadMeta,
        payload.isAcceptableOrUnknown(data['payload']!, _payloadMeta),
      );
    } else if (isInserting) {
      context.missing(_payloadMeta);
    }
    if (data.containsKey('last_updated')) {
      context.handle(
        _lastUpdatedMeta,
        lastUpdated.isAcceptableOrUnknown(
          data['last_updated']!,
          _lastUpdatedMeta,
        ),
      );
    } else if (isInserting) {
      context.missing(_lastUpdatedMeta);
    }
    if (data.containsKey('id')) {
      context.handle(_idMeta, id.isAcceptableOrUnknown(data['id']!, _idMeta));
    }
    return context;
  }

  @override
  Set<GeneratedColumn> get $primaryKey => {id};
  @override
  CachedProfileRow map(Map<String, dynamic> data, {String? tablePrefix}) {
    final effectivePrefix = tablePrefix != null ? '$tablePrefix.' : '';
    return CachedProfileRow(
      payload: attachedDatabase.typeMapping.read(
        DriftSqlType.string,
        data['${effectivePrefix}payload'],
      )!,
      lastUpdated: attachedDatabase.typeMapping.read(
        DriftSqlType.dateTime,
        data['${effectivePrefix}last_updated'],
      )!,
      id: attachedDatabase.typeMapping.read(
        DriftSqlType.int,
        data['${effectivePrefix}id'],
      )!,
    );
  }

  @override
  $CachedProfileTable createAlias(String alias) {
    return $CachedProfileTable(attachedDatabase, alias);
  }
}

class CachedProfileRow extends DataClass
    implements Insertable<CachedProfileRow> {
  final String payload;
  final DateTime lastUpdated;
  final int id;
  const CachedProfileRow({
    required this.payload,
    required this.lastUpdated,
    required this.id,
  });
  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    map['payload'] = Variable<String>(payload);
    map['last_updated'] = Variable<DateTime>(lastUpdated);
    map['id'] = Variable<int>(id);
    return map;
  }

  CachedProfileCompanion toCompanion(bool nullToAbsent) {
    return CachedProfileCompanion(
      payload: Value(payload),
      lastUpdated: Value(lastUpdated),
      id: Value(id),
    );
  }

  factory CachedProfileRow.fromJson(
    Map<String, dynamic> json, {
    ValueSerializer? serializer,
  }) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return CachedProfileRow(
      payload: serializer.fromJson<String>(json['payload']),
      lastUpdated: serializer.fromJson<DateTime>(json['lastUpdated']),
      id: serializer.fromJson<int>(json['id']),
    );
  }
  @override
  Map<String, dynamic> toJson({ValueSerializer? serializer}) {
    serializer ??= driftRuntimeOptions.defaultSerializer;
    return <String, dynamic>{
      'payload': serializer.toJson<String>(payload),
      'lastUpdated': serializer.toJson<DateTime>(lastUpdated),
      'id': serializer.toJson<int>(id),
    };
  }

  CachedProfileRow copyWith({
    String? payload,
    DateTime? lastUpdated,
    int? id,
  }) => CachedProfileRow(
    payload: payload ?? this.payload,
    lastUpdated: lastUpdated ?? this.lastUpdated,
    id: id ?? this.id,
  );
  CachedProfileRow copyWithCompanion(CachedProfileCompanion data) {
    return CachedProfileRow(
      payload: data.payload.present ? data.payload.value : this.payload,
      lastUpdated: data.lastUpdated.present
          ? data.lastUpdated.value
          : this.lastUpdated,
      id: data.id.present ? data.id.value : this.id,
    );
  }

  @override
  String toString() {
    return (StringBuffer('CachedProfileRow(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id')
          ..write(')'))
        .toString();
  }

  @override
  int get hashCode => Object.hash(payload, lastUpdated, id);
  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      (other is CachedProfileRow &&
          other.payload == this.payload &&
          other.lastUpdated == this.lastUpdated &&
          other.id == this.id);
}

class CachedProfileCompanion extends UpdateCompanion<CachedProfileRow> {
  final Value<String> payload;
  final Value<DateTime> lastUpdated;
  final Value<int> id;
  const CachedProfileCompanion({
    this.payload = const Value.absent(),
    this.lastUpdated = const Value.absent(),
    this.id = const Value.absent(),
  });
  CachedProfileCompanion.insert({
    required String payload,
    required DateTime lastUpdated,
    this.id = const Value.absent(),
  }) : payload = Value(payload),
       lastUpdated = Value(lastUpdated);
  static Insertable<CachedProfileRow> custom({
    Expression<String>? payload,
    Expression<DateTime>? lastUpdated,
    Expression<int>? id,
  }) {
    return RawValuesInsertable({
      if (payload != null) 'payload': payload,
      if (lastUpdated != null) 'last_updated': lastUpdated,
      if (id != null) 'id': id,
    });
  }

  CachedProfileCompanion copyWith({
    Value<String>? payload,
    Value<DateTime>? lastUpdated,
    Value<int>? id,
  }) {
    return CachedProfileCompanion(
      payload: payload ?? this.payload,
      lastUpdated: lastUpdated ?? this.lastUpdated,
      id: id ?? this.id,
    );
  }

  @override
  Map<String, Expression> toColumns(bool nullToAbsent) {
    final map = <String, Expression>{};
    if (payload.present) {
      map['payload'] = Variable<String>(payload.value);
    }
    if (lastUpdated.present) {
      map['last_updated'] = Variable<DateTime>(lastUpdated.value);
    }
    if (id.present) {
      map['id'] = Variable<int>(id.value);
    }
    return map;
  }

  @override
  String toString() {
    return (StringBuffer('CachedProfileCompanion(')
          ..write('payload: $payload, ')
          ..write('lastUpdated: $lastUpdated, ')
          ..write('id: $id')
          ..write(')'))
        .toString();
  }
}

abstract class _$AppDatabase extends GeneratedDatabase {
  _$AppDatabase(QueryExecutor e) : super(e);
  $AppDatabaseManager get managers => $AppDatabaseManager(this);
  late final $CachedRequestsTable cachedRequests = $CachedRequestsTable(this);
  late final $CachedHistoryTable cachedHistory = $CachedHistoryTable(this);
  late final $CachedCertificatesTable cachedCertificates =
      $CachedCertificatesTable(this);
  late final $CachedProfileTable cachedProfile = $CachedProfileTable(this);
  @override
  Iterable<TableInfo<Table, Object?>> get allTables =>
      allSchemaEntities.whereType<TableInfo<Table, Object?>>();
  @override
  List<DatabaseSchemaEntity> get allSchemaEntities => [
    cachedRequests,
    cachedHistory,
    cachedCertificates,
    cachedProfile,
  ];
}

typedef $$CachedRequestsTableCreateCompanionBuilder =
    CachedRequestsCompanion Function({
      required String payload,
      required DateTime lastUpdated,
      Value<int> id,
    });
typedef $$CachedRequestsTableUpdateCompanionBuilder =
    CachedRequestsCompanion Function({
      Value<String> payload,
      Value<DateTime> lastUpdated,
      Value<int> id,
    });

class $$CachedRequestsTableFilterComposer
    extends Composer<_$AppDatabase, $CachedRequestsTable> {
  $$CachedRequestsTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<int> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnFilters(column),
  );
}

class $$CachedRequestsTableOrderingComposer
    extends Composer<_$AppDatabase, $CachedRequestsTable> {
  $$CachedRequestsTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<int> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnOrderings(column),
  );
}

class $$CachedRequestsTableAnnotationComposer
    extends Composer<_$AppDatabase, $CachedRequestsTable> {
  $$CachedRequestsTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get payload =>
      $composableBuilder(column: $table.payload, builder: (column) => column);

  GeneratedColumn<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => column,
  );

  GeneratedColumn<int> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);
}

class $$CachedRequestsTableTableManager
    extends
        RootTableManager<
          _$AppDatabase,
          $CachedRequestsTable,
          CachedRequestRow,
          $$CachedRequestsTableFilterComposer,
          $$CachedRequestsTableOrderingComposer,
          $$CachedRequestsTableAnnotationComposer,
          $$CachedRequestsTableCreateCompanionBuilder,
          $$CachedRequestsTableUpdateCompanionBuilder,
          (
            CachedRequestRow,
            BaseReferences<
              _$AppDatabase,
              $CachedRequestsTable,
              CachedRequestRow
            >,
          ),
          CachedRequestRow,
          PrefetchHooks Function()
        > {
  $$CachedRequestsTableTableManager(
    _$AppDatabase db,
    $CachedRequestsTable table,
  ) : super(
        TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$CachedRequestsTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$CachedRequestsTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$CachedRequestsTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback:
              ({
                Value<String> payload = const Value.absent(),
                Value<DateTime> lastUpdated = const Value.absent(),
                Value<int> id = const Value.absent(),
              }) => CachedRequestsCompanion(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
              ),
          createCompanionCallback:
              ({
                required String payload,
                required DateTime lastUpdated,
                Value<int> id = const Value.absent(),
              }) => CachedRequestsCompanion.insert(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
              ),
          withReferenceMapper: (p0) => p0
              .map(
                (e) => (
                  e.readTable<$CachedRequestsTable, CachedRequestRow>(table),
                  BaseReferences<
                    _$AppDatabase,
                    $CachedRequestsTable,
                    CachedRequestRow
                  >(db, table, e),
                ),
              )
              .toList(),
          prefetchHooksCallback: null,
        ),
      );
}

typedef $$CachedRequestsTableProcessedTableManager =
    ProcessedTableManager<
      _$AppDatabase,
      $CachedRequestsTable,
      CachedRequestRow,
      $$CachedRequestsTableFilterComposer,
      $$CachedRequestsTableOrderingComposer,
      $$CachedRequestsTableAnnotationComposer,
      $$CachedRequestsTableCreateCompanionBuilder,
      $$CachedRequestsTableUpdateCompanionBuilder,
      (
        CachedRequestRow,
        BaseReferences<_$AppDatabase, $CachedRequestsTable, CachedRequestRow>,
      ),
      CachedRequestRow,
      PrefetchHooks Function()
    >;
typedef $$CachedHistoryTableCreateCompanionBuilder =
    CachedHistoryCompanion Function({
      required String payload,
      required DateTime lastUpdated,
      required String id,
      Value<int> rowid,
    });
typedef $$CachedHistoryTableUpdateCompanionBuilder =
    CachedHistoryCompanion Function({
      Value<String> payload,
      Value<DateTime> lastUpdated,
      Value<String> id,
      Value<int> rowid,
    });

class $$CachedHistoryTableFilterComposer
    extends Composer<_$AppDatabase, $CachedHistoryTable> {
  $$CachedHistoryTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<String> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnFilters(column),
  );
}

class $$CachedHistoryTableOrderingComposer
    extends Composer<_$AppDatabase, $CachedHistoryTable> {
  $$CachedHistoryTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<String> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnOrderings(column),
  );
}

class $$CachedHistoryTableAnnotationComposer
    extends Composer<_$AppDatabase, $CachedHistoryTable> {
  $$CachedHistoryTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get payload =>
      $composableBuilder(column: $table.payload, builder: (column) => column);

  GeneratedColumn<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => column,
  );

  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);
}

class $$CachedHistoryTableTableManager
    extends
        RootTableManager<
          _$AppDatabase,
          $CachedHistoryTable,
          CachedHistoryRow,
          $$CachedHistoryTableFilterComposer,
          $$CachedHistoryTableOrderingComposer,
          $$CachedHistoryTableAnnotationComposer,
          $$CachedHistoryTableCreateCompanionBuilder,
          $$CachedHistoryTableUpdateCompanionBuilder,
          (
            CachedHistoryRow,
            BaseReferences<
              _$AppDatabase,
              $CachedHistoryTable,
              CachedHistoryRow
            >,
          ),
          CachedHistoryRow,
          PrefetchHooks Function()
        > {
  $$CachedHistoryTableTableManager(_$AppDatabase db, $CachedHistoryTable table)
    : super(
        TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$CachedHistoryTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$CachedHistoryTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$CachedHistoryTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback:
              ({
                Value<String> payload = const Value.absent(),
                Value<DateTime> lastUpdated = const Value.absent(),
                Value<String> id = const Value.absent(),
                Value<int> rowid = const Value.absent(),
              }) => CachedHistoryCompanion(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
                rowid: rowid,
              ),
          createCompanionCallback:
              ({
                required String payload,
                required DateTime lastUpdated,
                required String id,
                Value<int> rowid = const Value.absent(),
              }) => CachedHistoryCompanion.insert(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
                rowid: rowid,
              ),
          withReferenceMapper: (p0) => p0
              .map(
                (e) => (
                  e.readTable<$CachedHistoryTable, CachedHistoryRow>(table),
                  BaseReferences<
                    _$AppDatabase,
                    $CachedHistoryTable,
                    CachedHistoryRow
                  >(db, table, e),
                ),
              )
              .toList(),
          prefetchHooksCallback: null,
        ),
      );
}

typedef $$CachedHistoryTableProcessedTableManager =
    ProcessedTableManager<
      _$AppDatabase,
      $CachedHistoryTable,
      CachedHistoryRow,
      $$CachedHistoryTableFilterComposer,
      $$CachedHistoryTableOrderingComposer,
      $$CachedHistoryTableAnnotationComposer,
      $$CachedHistoryTableCreateCompanionBuilder,
      $$CachedHistoryTableUpdateCompanionBuilder,
      (
        CachedHistoryRow,
        BaseReferences<_$AppDatabase, $CachedHistoryTable, CachedHistoryRow>,
      ),
      CachedHistoryRow,
      PrefetchHooks Function()
    >;
typedef $$CachedCertificatesTableCreateCompanionBuilder =
    CachedCertificatesCompanion Function({
      required String payload,
      required DateTime lastUpdated,
      required String id,
      Value<int> rowid,
    });
typedef $$CachedCertificatesTableUpdateCompanionBuilder =
    CachedCertificatesCompanion Function({
      Value<String> payload,
      Value<DateTime> lastUpdated,
      Value<String> id,
      Value<int> rowid,
    });

class $$CachedCertificatesTableFilterComposer
    extends Composer<_$AppDatabase, $CachedCertificatesTable> {
  $$CachedCertificatesTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<String> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnFilters(column),
  );
}

class $$CachedCertificatesTableOrderingComposer
    extends Composer<_$AppDatabase, $CachedCertificatesTable> {
  $$CachedCertificatesTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<String> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnOrderings(column),
  );
}

class $$CachedCertificatesTableAnnotationComposer
    extends Composer<_$AppDatabase, $CachedCertificatesTable> {
  $$CachedCertificatesTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get payload =>
      $composableBuilder(column: $table.payload, builder: (column) => column);

  GeneratedColumn<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => column,
  );

  GeneratedColumn<String> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);
}

class $$CachedCertificatesTableTableManager
    extends
        RootTableManager<
          _$AppDatabase,
          $CachedCertificatesTable,
          CachedCertificateRow,
          $$CachedCertificatesTableFilterComposer,
          $$CachedCertificatesTableOrderingComposer,
          $$CachedCertificatesTableAnnotationComposer,
          $$CachedCertificatesTableCreateCompanionBuilder,
          $$CachedCertificatesTableUpdateCompanionBuilder,
          (
            CachedCertificateRow,
            BaseReferences<
              _$AppDatabase,
              $CachedCertificatesTable,
              CachedCertificateRow
            >,
          ),
          CachedCertificateRow,
          PrefetchHooks Function()
        > {
  $$CachedCertificatesTableTableManager(
    _$AppDatabase db,
    $CachedCertificatesTable table,
  ) : super(
        TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$CachedCertificatesTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$CachedCertificatesTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$CachedCertificatesTableAnnotationComposer(
                $db: db,
                $table: table,
              ),
          updateCompanionCallback:
              ({
                Value<String> payload = const Value.absent(),
                Value<DateTime> lastUpdated = const Value.absent(),
                Value<String> id = const Value.absent(),
                Value<int> rowid = const Value.absent(),
              }) => CachedCertificatesCompanion(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
                rowid: rowid,
              ),
          createCompanionCallback:
              ({
                required String payload,
                required DateTime lastUpdated,
                required String id,
                Value<int> rowid = const Value.absent(),
              }) => CachedCertificatesCompanion.insert(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
                rowid: rowid,
              ),
          withReferenceMapper: (p0) => p0
              .map(
                (e) => (
                  e.readTable<$CachedCertificatesTable, CachedCertificateRow>(
                    table,
                  ),
                  BaseReferences<
                    _$AppDatabase,
                    $CachedCertificatesTable,
                    CachedCertificateRow
                  >(db, table, e),
                ),
              )
              .toList(),
          prefetchHooksCallback: null,
        ),
      );
}

typedef $$CachedCertificatesTableProcessedTableManager =
    ProcessedTableManager<
      _$AppDatabase,
      $CachedCertificatesTable,
      CachedCertificateRow,
      $$CachedCertificatesTableFilterComposer,
      $$CachedCertificatesTableOrderingComposer,
      $$CachedCertificatesTableAnnotationComposer,
      $$CachedCertificatesTableCreateCompanionBuilder,
      $$CachedCertificatesTableUpdateCompanionBuilder,
      (
        CachedCertificateRow,
        BaseReferences<
          _$AppDatabase,
          $CachedCertificatesTable,
          CachedCertificateRow
        >,
      ),
      CachedCertificateRow,
      PrefetchHooks Function()
    >;
typedef $$CachedProfileTableCreateCompanionBuilder =
    CachedProfileCompanion Function({
      required String payload,
      required DateTime lastUpdated,
      Value<int> id,
    });
typedef $$CachedProfileTableUpdateCompanionBuilder =
    CachedProfileCompanion Function({
      Value<String> payload,
      Value<DateTime> lastUpdated,
      Value<int> id,
    });

class $$CachedProfileTableFilterComposer
    extends Composer<_$AppDatabase, $CachedProfileTable> {
  $$CachedProfileTableFilterComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnFilters<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnFilters(column),
  );

  ColumnFilters<int> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnFilters(column),
  );
}

class $$CachedProfileTableOrderingComposer
    extends Composer<_$AppDatabase, $CachedProfileTable> {
  $$CachedProfileTableOrderingComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  ColumnOrderings<String> get payload => $composableBuilder(
    column: $table.payload,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => ColumnOrderings(column),
  );

  ColumnOrderings<int> get id => $composableBuilder(
    column: $table.id,
    builder: (column) => ColumnOrderings(column),
  );
}

class $$CachedProfileTableAnnotationComposer
    extends Composer<_$AppDatabase, $CachedProfileTable> {
  $$CachedProfileTableAnnotationComposer({
    required super.$db,
    required super.$table,
    super.joinBuilder,
    super.$addJoinBuilderToRootComposer,
    super.$removeJoinBuilderFromRootComposer,
  });
  GeneratedColumn<String> get payload =>
      $composableBuilder(column: $table.payload, builder: (column) => column);

  GeneratedColumn<DateTime> get lastUpdated => $composableBuilder(
    column: $table.lastUpdated,
    builder: (column) => column,
  );

  GeneratedColumn<int> get id =>
      $composableBuilder(column: $table.id, builder: (column) => column);
}

class $$CachedProfileTableTableManager
    extends
        RootTableManager<
          _$AppDatabase,
          $CachedProfileTable,
          CachedProfileRow,
          $$CachedProfileTableFilterComposer,
          $$CachedProfileTableOrderingComposer,
          $$CachedProfileTableAnnotationComposer,
          $$CachedProfileTableCreateCompanionBuilder,
          $$CachedProfileTableUpdateCompanionBuilder,
          (
            CachedProfileRow,
            BaseReferences<
              _$AppDatabase,
              $CachedProfileTable,
              CachedProfileRow
            >,
          ),
          CachedProfileRow,
          PrefetchHooks Function()
        > {
  $$CachedProfileTableTableManager(_$AppDatabase db, $CachedProfileTable table)
    : super(
        TableManagerState(
          db: db,
          table: table,
          createFilteringComposer: () =>
              $$CachedProfileTableFilterComposer($db: db, $table: table),
          createOrderingComposer: () =>
              $$CachedProfileTableOrderingComposer($db: db, $table: table),
          createComputedFieldComposer: () =>
              $$CachedProfileTableAnnotationComposer($db: db, $table: table),
          updateCompanionCallback:
              ({
                Value<String> payload = const Value.absent(),
                Value<DateTime> lastUpdated = const Value.absent(),
                Value<int> id = const Value.absent(),
              }) => CachedProfileCompanion(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
              ),
          createCompanionCallback:
              ({
                required String payload,
                required DateTime lastUpdated,
                Value<int> id = const Value.absent(),
              }) => CachedProfileCompanion.insert(
                payload: payload,
                lastUpdated: lastUpdated,
                id: id,
              ),
          withReferenceMapper: (p0) => p0
              .map(
                (e) => (
                  e.readTable<$CachedProfileTable, CachedProfileRow>(table),
                  BaseReferences<
                    _$AppDatabase,
                    $CachedProfileTable,
                    CachedProfileRow
                  >(db, table, e),
                ),
              )
              .toList(),
          prefetchHooksCallback: null,
        ),
      );
}

typedef $$CachedProfileTableProcessedTableManager =
    ProcessedTableManager<
      _$AppDatabase,
      $CachedProfileTable,
      CachedProfileRow,
      $$CachedProfileTableFilterComposer,
      $$CachedProfileTableOrderingComposer,
      $$CachedProfileTableAnnotationComposer,
      $$CachedProfileTableCreateCompanionBuilder,
      $$CachedProfileTableUpdateCompanionBuilder,
      (
        CachedProfileRow,
        BaseReferences<_$AppDatabase, $CachedProfileTable, CachedProfileRow>,
      ),
      CachedProfileRow,
      PrefetchHooks Function()
    >;

class $AppDatabaseManager {
  final _$AppDatabase _db;
  $AppDatabaseManager(this._db);
  $$CachedRequestsTableTableManager get cachedRequests =>
      $$CachedRequestsTableTableManager(_db, _db.cachedRequests);
  $$CachedHistoryTableTableManager get cachedHistory =>
      $$CachedHistoryTableTableManager(_db, _db.cachedHistory);
  $$CachedCertificatesTableTableManager get cachedCertificates =>
      $$CachedCertificatesTableTableManager(_db, _db.cachedCertificates);
  $$CachedProfileTableTableManager get cachedProfile =>
      $$CachedProfileTableTableManager(_db, _db.cachedProfile);
}
