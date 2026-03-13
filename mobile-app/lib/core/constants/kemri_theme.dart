import 'package:flutter/material.dart';

/// KEMRI brand colors for the mobile app.
class KemriColors {
  KemriColors._();

  static const Color primary = Color(0xFF06ABDD); // Turquoise Blue
  static const Color red = Color(0xFFE04332); // Tomato Red
  static const Color maroon = Color(0xFF611D16); // Maroon accent
  static const Color black = Color(0xFF030102); // Primary text
  static const Color light = Color(0xFFEE9A91); // Blush / light accent

  static const Color background = Color(0xFFF8FAFC);
  static const Color card = Colors.white;
  static const Color border = Color(0xFFE5E7EB);
}

/// Global ThemeData for the KEMRI mobile app.
final ThemeData kemriTheme = ThemeData(
  colorScheme: const ColorScheme(
    brightness: Brightness.light,
    primary: KemriColors.primary,
    onPrimary: Colors.white,
    secondary: KemriColors.maroon,
    onSecondary: Colors.white,
    error: KemriColors.red,
    onError: Colors.white,
    surface: KemriColors.card,
    onSurface: KemriColors.black,
  ),
  scaffoldBackgroundColor: KemriColors.background,
  appBarTheme: const AppBarTheme(
    backgroundColor: KemriColors.primary,
    foregroundColor: Colors.white,
    elevation: 0,
  ),
  floatingActionButtonTheme: const FloatingActionButtonThemeData(
    backgroundColor: KemriColors.primary,
    foregroundColor: Colors.white,
  ),
  elevatedButtonTheme: ElevatedButtonThemeData(
    style: ElevatedButton.styleFrom(
      backgroundColor: KemriColors.primary,
      foregroundColor: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(8),
      ),
    ),
  ),
);

