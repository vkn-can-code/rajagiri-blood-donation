import 'dart:io';

import 'package:rlyfe/core/network/mock_api_adapter.dart';

/// Reads the same fixtures the app ships in `assets/mock/`. Read
/// synchronously so widget tests (fake async) need no real I/O.
Future<String> loadFixture(String name) =>
    Future.value(File('assets/mock/$name').readAsStringSync());

MockApiAdapter fixtureAdapter() => MockApiAdapter(loader: loadFixture);
