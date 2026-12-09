import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:rlyfe/core/network/api_exception.dart';
import 'package:rlyfe/core/providers.dart';
import 'package:rlyfe/features/auth/presentation/auth_controller.dart';

/// Placeholder until the real login screen (M2). In mock mode it offers a
/// one-tap demo sign-in so the shell can be reached.
class SignInPage extends ConsumerStatefulWidget {
  const SignInPage({super.key});

  @override
  ConsumerState<SignInPage> createState() => _SignInPageState();
}

class _SignInPageState extends ConsumerState<SignInPage> {
  bool _busy = false;
  String? _error;

  Future<void> _demoSignIn() async {
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      await ref
          .read(authControllerProvider.notifier)
          .login('demo.donor@rajagiri.edu', 'password');
    } on ApiException catch (e) {
      setState(() => _error = e.message ?? 'Sign-in failed');
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final isMock = ref.watch(appConfigProvider).isMock;
    final theme = Theme.of(context);
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Icon(Icons.bloodtype, size: 64, color: theme.colorScheme.primary),
              const SizedBox(height: 16),
              Text('RLyfe', textAlign: TextAlign.center, style: theme.textTheme.headlineMedium),
              const SizedBox(height: 8),
              const Text(
                'Sign-in screen arrives in M2.',
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 32),
              if (isMock)
                FilledButton(
                  onPressed: _busy ? null : _demoSignIn,
                  child: Text(_busy ? 'Signing in…' : 'Continue as demo donor (mock)'),
                ),
              if (_error != null) ...[
                const SizedBox(height: 12),
                Text(_error!, style: TextStyle(color: theme.colorScheme.error)),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
