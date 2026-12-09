import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:rlyfe/core/widgets/placeholder_tab.dart';
import 'package:rlyfe/features/auth/presentation/auth_controller.dart';

class ProfilePage extends ConsumerWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) => PlaceholderTab(
    title: 'Profile',
    icon: Icons.person,
    milestone: 'M5',
    child: Center(
      child: OutlinedButton.icon(
        icon: const Icon(Icons.logout),
        label: const Text('Sign out'),
        onPressed: () => ref.read(authControllerProvider.notifier).logout(),
      ),
    ),
  );
}
