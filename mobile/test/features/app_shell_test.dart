import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:rlyfe/app.dart';
import 'package:rlyfe/core/config/app_config.dart';
import 'package:rlyfe/core/network/mock_api_adapter.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/core/router/app_router.dart';
import 'package:rlyfe/core/session/local_data_wiper.dart';
import 'package:rlyfe/core/storage/db_key_store.dart';
import 'package:rlyfe/core/storage/token_store.dart';
import 'package:rlyfe/features/auth/presentation/auth_controller.dart';

import '../helpers.dart';

void main() {
  group('authRedirect', () {
    test('signed out goes to sign-in', () {
      expect(authRedirect(status: AuthStatus.signedOut, location: Routes.requests), Routes.signIn);
      expect(authRedirect(status: AuthStatus.signedOut, location: Routes.signIn), isNull);
    });
    test('signed in leaves auth pages', () {
      expect(authRedirect(status: AuthStatus.signedIn, location: Routes.signIn), Routes.requests);
      expect(authRedirect(status: AuthStatus.signedIn, location: Routes.history), isNull);
    });
    test('unknown waits on splash', () {
      expect(authRedirect(status: null, location: Routes.profile), Routes.splash);
    });
  });

  testWidgets('mock sign-in → 4-tab shell → tabs → sign out wipes', (tester) async {
    final tokens = InMemoryTokenStore();
    var wiped = 0;
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          appConfigProvider.overrideWithValue(
            AppConfig.fromEnvironment().copyWith(apiMode: ApiMode.mock),
          ),
          tokenStoreProvider.overrideWithValue(tokens),
          httpAdapterProvider.overrideWithValue(MockApiAdapter(loader: loadFixture)),
          localDataWiperProvider.overrideWithValue(
            LocalDataWiper(
              tokenStore: tokens,
              dbKeyStore: InMemoryDbKeyStore(),
              closeDatabase: () async => wiped++,
              deleteDatabaseFile: () async {},
            ),
          ),
        ],
        child: const RlyfeApp(),
      ),
    );
    // Real file I/O (fixtures) needs runAsync.
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 50)));
    await tester.pumpAndSettle();

    expect(find.text('Continue as demo donor (mock)'), findsOneWidget);
    await tester.tap(find.text('Continue as demo donor (mock)'));
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
    await tester.pumpAndSettle();
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
    await tester.pumpAndSettle();

    expect(find.byType(NavigationBar), findsOneWidget);
    for (final label in ['Requests', 'History', 'Certificates', 'Profile']) {
      expect(find.descendant(of: find.byType(NavigationBar), matching: find.text(label)), findsOneWidget);
    }
    expect(find.text('Rajagiri Hospital, Aluva'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.history_outlined));
    await tester.pumpAndSettle();
    expect(find.text('History — coming in M4'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.person_outline));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Sign out'));
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 100)));
    await tester.pumpAndSettle();

    expect(wiped, 1);
    expect(await tokens.read(), isNull);
    expect(find.text('Continue as demo donor (mock)'), findsOneWidget);
  });
}
