import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// Exact design tokens extracted from Google Stitch (Home___Breaking_News__Android_.html)
class FivestarColors {
  static const Color brandRed = Color(0xFFD71920);
  static const Color onBrandRed = Color(0xFFFFFFFF);
  static const Color lightPrimary = Color(0xFFAE0011);
  static const Color lightSecondaryContainer = Color(0xFFFFE9E6);
  static const Color lightOnSecondaryContainer = Color(0xFF690006);
  static const Color lightTertiary = Color(0xFF00588F);
  static const Color liveGreen = Color(0xFF15803D);

  static const Color lightBackground = Color(0xFFF5F5F5);
  static const Color lightSurface = Color(0xFFFFFFFF);
  static const Color lightSurfaceLow = Color(0xFFF7F7F8);
  static const Color lightSurfaceContainer = Color(0xFFEFEFEF);
  static const Color lightOnSurface = Color(0xFF222222);
  static const Color lightOnSurfaceVariant = Color(0xFF555555);
  static const Color lightOutline = Color(0xFF767676);
  static const Color lightOutlineVariant = Color(0xFFE0E0E0);

  static const Color darkBackground = Color(0xFF141416);
  static const Color darkSurface = Color(0xFF1B1B1E);
  static const Color darkSurfaceContainer = Color(0xFF252529);
  static const Color darkOnSurface = Color(0xFFF2F2F4);
  static const Color darkOnSurfaceVariant = Color(0xFFB8B8C0);
  static const Color darkOutlineVariant = Color(0xFF38383E);
}

class FivestarTheme {
  static ThemeData lightTheme() {
    final base = ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      scaffoldBackgroundColor: FivestarColors.lightBackground,
      colorScheme: const ColorScheme.light(
        primary: FivestarColors.brandRed,
        onPrimary: FivestarColors.onBrandRed,
        primaryContainer: FivestarColors.brandRed,
        onPrimaryContainer: FivestarColors.onBrandRed,
        secondary: FivestarColors.lightPrimary,
        secondaryContainer: FivestarColors.lightSecondaryContainer,
        onSecondaryContainer: FivestarColors.lightOnSecondaryContainer,
        surface: FivestarColors.lightSurface,
        onSurface: FivestarColors.lightOnSurface,
        outline: FivestarColors.lightOutline,
        outlineVariant: FivestarColors.lightOutlineVariant,
      ),
    );

    return base.copyWith(
      textTheme: GoogleFonts.latoTextTheme(base.textTheme).copyWith(
        headlineMedium: GoogleFonts.gelasio(
          fontSize: 20,
          height: 1.3,
          fontWeight: FontWeight.w700,
          color: FivestarColors.lightOnSurface,
        ),
        headlineSmall: GoogleFonts.gelasio(
          fontSize: 18,
          height: 1.33,
          fontWeight: FontWeight.w700,
          color: FivestarColors.lightOnSurface,
        ),
        titleMedium: GoogleFonts.lato(
          fontSize: 16,
          fontWeight: FontWeight.w700,
          color: FivestarColors.lightOnSurface,
        ),
        titleSmall: GoogleFonts.lato(
          fontSize: 14,
          height: 1.4,
          fontWeight: FontWeight.w700,
          color: FivestarColors.lightOnSurface,
        ),
        bodyMedium: GoogleFonts.lato(
          fontSize: 15,
          height: 1.46,
          color: FivestarColors.lightOnSurfaceVariant,
        ),
        bodySmall: GoogleFonts.lato(
          fontSize: 13,
          height: 1.38,
          color: FivestarColors.lightOnSurfaceVariant,
        ),
        labelLarge: GoogleFonts.lato(
          fontSize: 14,
          fontWeight: FontWeight.w700,
        ),
        labelSmall: GoogleFonts.lato(
          fontSize: 11,
          fontWeight: FontWeight.w700,
          letterSpacing: 0.4,
        ),
      ),
      cardTheme: CardThemeData(
        color: FivestarColors.lightSurface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: FivestarColors.lightOutlineVariant),
        ),
      ),
    );
  }
}
