import 'package:flutter/material.dart';
import 'package:rlyfe/core/widgets/placeholder_tab.dart';

class HistoryPage extends StatelessWidget {
  const HistoryPage({super.key});

  @override
  Widget build(BuildContext context) =>
      const PlaceholderTab(title: 'History', icon: Icons.history, milestone: 'M4');
}
