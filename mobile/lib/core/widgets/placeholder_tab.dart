import 'package:flutter/material.dart';

/// Temporary tab body until the feature milestone lands.
class PlaceholderTab extends StatelessWidget {
  const PlaceholderTab({
    required this.title,
    required this.icon,
    required this.milestone,
    this.child,
    super.key,
  });

  final String title;
  final IconData icon;
  final String milestone;
  final Widget? child;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(title)),
      body: child ??
          Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(icon, size: 48, color: Theme.of(context).colorScheme.primary),
                const SizedBox(height: 12),
                Text('$title — coming in $milestone'),
              ],
            ),
          ),
    );
  }
}
