import 'package:flutter/material.dart';
import 'package:rlyfe/core/widgets/placeholder_tab.dart';

class CertificatesPage extends StatelessWidget {
  const CertificatesPage({super.key});

  @override
  Widget build(BuildContext context) => const PlaceholderTab(
    title: 'Certificates',
    icon: Icons.workspace_premium,
    milestone: 'M4',
  );
}
