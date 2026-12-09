import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/router/app_shell.dart';
import 'package:rlyfe/features/auth/presentation/auth_controller.dart';
import 'package:rlyfe/features/auth/presentation/sign_in_page.dart';
import 'package:rlyfe/features/certificates/presentation/certificates_page.dart';
import 'package:rlyfe/features/history/presentation/history_page.dart';
import 'package:rlyfe/features/profile/presentation/profile_page.dart';
import 'package:rlyfe/features/requests/presentation/requests_page.dart';

part 'app_router.g.dart';

abstract final class Routes {
  static const splash = '/splash';
  static const signIn = '/sign-in';
  static const requests = '/requests';
  static const history = '/history';
  static const certificates = '/certificates';
  static const profile = '/profile';
}

/// Pure redirect logic, unit-testable.
String? authRedirect({required AuthStatus? status, required String location}) {
  if (status == null) return location == Routes.splash ? null : Routes.splash;
  final onAuthPage = location == Routes.signIn || location == Routes.splash;
  if (status == AuthStatus.signedOut) return location == Routes.signIn ? null : Routes.signIn;
  return onAuthPage ? Routes.requests : null;
}

@Riverpod(keepAlive: true)
GoRouter appRouter(Ref ref) {
  final refresh = ValueNotifier<int>(0);
  ref
    ..listen(authControllerProvider, (_, _) => refresh.value++)
    ..onDispose(refresh.dispose);

  final router = GoRouter(
    initialLocation: Routes.splash,
    refreshListenable: refresh,
    redirect: (context, state) => authRedirect(
      status: ref.read(authControllerProvider).value,
      location: state.matchedLocation,
    ),
    routes: [
      GoRoute(
        path: Routes.splash,
        builder: (_, _) => const Scaffold(body: Center(child: CircularProgressIndicator())),
      ),
      GoRoute(path: Routes.signIn, builder: (_, _) => const SignInPage()),
      StatefulShellRoute.indexedStack(
        builder: (_, _, shell) => AppShell(shell: shell),
        branches: [
          StatefulShellBranch(
            routes: [GoRoute(path: Routes.requests, builder: (_, _) => const RequestsPage())],
          ),
          StatefulShellBranch(
            routes: [GoRoute(path: Routes.history, builder: (_, _) => const HistoryPage())],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(path: Routes.certificates, builder: (_, _) => const CertificatesPage()),
            ],
          ),
          StatefulShellBranch(
            routes: [GoRoute(path: Routes.profile, builder: (_, _) => const ProfilePage())],
          ),
        ],
      ),
    ],
  );
  ref.onDispose(router.dispose);
  return router;
}
