import 'package:flutter/material.dart';

/// Brand colours taken from the web app (`frontend/src`).
abstract final class BrandColors {
  static const red = Color(0xFFB91C1C); // primary red
  static const redBright = Color(0xFFDC2626);
  static const redDark = Color(0xFF991B1B);
  static const ink = Color(0xFF0F172A); // slate-900 text
  static const muted = Color(0xFF64748B); // slate-500
  static const border = Color(0xFFE2E8F0); // slate-200
  static const surface = Color(0xFFF8FAFC); // slate-50
}

abstract final class AppTheme {
  static ThemeData light() {
    final scheme = ColorScheme.fromSeed(
      seedColor: BrandColors.red,
      primary: BrandColors.red,
      onPrimary: Colors.white,
      error: BrandColors.redDark,
      surface: Colors.white,
      onSurface: BrandColors.ink,
    );
    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: BrandColors.surface,
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.white,
        foregroundColor: BrandColors.ink,
        elevation: 0,
        scrolledUnderElevation: 1,
      ),
      dividerTheme: const DividerThemeData(color: BrandColors.border),
      cardTheme: const CardThemeData(
        color: Colors.white,
        elevation: 0,
        shape: RoundedRectangleBorder(
          side: BorderSide(color: BrandColors.border),
          borderRadius: BorderRadius.all(Radius.circular(12)),
        ),
      ),
      navigationBarTheme: NavigationBarThemeData(
        backgroundColor: Colors.white,
        indicatorColor: BrandColors.red.withValues(alpha: 0.12),
      ),
    );
  }
}
