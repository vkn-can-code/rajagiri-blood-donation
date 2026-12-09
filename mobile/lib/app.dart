import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:rlyfe/core/router/app_router.dart';
import 'package:rlyfe/core/theme/app_theme.dart';

class RlyfeApp extends ConsumerWidget {
  const RlyfeApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) => MaterialApp.router(
    title: 'RLyfe',
    theme: AppTheme.light(),
    routerConfig: ref.watch(appRouterProvider),
    debugShowCheckedModeBanner: false,
  );
}
