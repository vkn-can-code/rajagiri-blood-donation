import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/auth/data/auth_repository.dart';

part 'auth_controller.g.dart';

enum AuthStatus { signedOut, signedIn }

/// App-wide session state. The router's redirect guard listens to it.
@Riverpod(keepAlive: true)
class AuthController extends _$AuthController {
  @override
  Future<AuthStatus> build() async {
    final has = await ref.watch(authRepositoryProvider).hasSession();
    return has ? AuthStatus.signedIn : AuthStatus.signedOut;
  }

  Future<void> login(String email, String password) async {
    await ref.read(authRepositoryProvider).login(email: email, password: password);
    state = const AsyncData(AuthStatus.signedIn);
  }

  Future<void> logout() async {
    await ref.read(authRepositoryProvider).logout();
    await _wipeAndSignOut();
  }

  /// Called by the API client when the refresh token is rejected.
  Future<void> onSessionRevoked() => _wipeAndSignOut();

  Future<void> _wipeAndSignOut() async {
    try {
      await ref.read(localDataWiperProvider).wipeLocalData();
    } finally {
      state = const AsyncData(AuthStatus.signedOut);
    }
  }
}
