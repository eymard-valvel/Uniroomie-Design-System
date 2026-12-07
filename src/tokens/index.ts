/**
 * UniRoomie Design Tokens
 * ------------------------------------------------------------------
 * Pure TypeScript objects so the SAME source of truth can be consumed by
 * React Native / Expo (`StyleSheet.create`) and by the web build.
 *
 * Brand manual (official):
 *  - primary        #FC5D1F  Naranja UniRoomie (CTA, logo, pins, badges)
 *  - secondaryDark  #1A2530  Azul UniRoomie (texto light / fondo dark)
 *  - accentSoft     #F5D0B5  Naranja claro (íconos, estados suaves)
 *  - bgLight        #F5EFEB  Beige (fondo de pantallas light)
 *  - surfaceLight   #FFFFFF  Tarjetas / inputs / modales light
 *  - surfaceDark    #233140  Superficies elevadas dark
 *  - surfaceDarkElevated #2C3D4F  Modales / bottom sheets dark
 *
 * NOTE: #000000 is never used. Dark base background is #1A2530.
 */

export type ThemeMode = "light" | "dark";

/* ------------------------------------------------------------------ */
/* Raw brand palette                                                   */
/* ------------------------------------------------------------------ */

export const brandColors = {
  primary: "#FC5D1F",
  primaryRgb: "252, 93, 31",
  secondaryDark: "#1A2530",
  secondaryDarkRgb: "26, 37, 48",
  accentSoft: "#F5D0B5",
  accentSoftRgb: "245, 208, 181",
  bgLight: "#F5EFEB",
  bgLightRgb: "245, 239, 235",
  surfaceLight: "#FFFFFF",
  surfaceDark: "#233140",
  surfaceDarkElevated: "#2C3D4F",
  darkTextPrimary: "#F5EFEB",
  darkTextSecondary: "#B8C2CC",
} as const;

/** Derived colors + supporting hues used across components. */
export const palette = {
  ...brandColors,
  primaryHover: "#FF7338",
  primaryPressed: "#D94A12",
  primaryDisabled: "#F7B59A",
  white: "#FFFFFF",
  /** Darkest allowed value (never pure black). */
  ink: "#0B1118",
  transparent: "transparent",
  error: "#D64545",
  errorDark: "#FF6B6B",
  success: "#1E9A6C",
  successDark: "#3DD68C",
  warning: "#E0A02B",
  warningDark: "#F5B94D",
  info: "#2583C5",
  infoDark: "#66B4E6",
  neutral100: "#F5EFEB",
  neutral200: "#EFE8E2",
  neutral300: "#E4DAD2",
  neutral400: "#C9BEB5",
  neutral500: "#9AA4AE",
  neutral600: "#7A8794",
  neutral700: "#4A5763",
  neutral800: "#2A3947",
  neutral900: "#1A2530",
} as const;

/* ------------------------------------------------------------------ */
/* Typography — Poppins, fallback Roboto                               */
/* ------------------------------------------------------------------ */

export const fontFamily = {
  /** Expo Google Fonts identifiers (primary). */
  regular: "Poppins_400Regular",
  medium: "Poppins_500Medium",
  semiBold: "Poppins_600SemiBold",
  bold: "Poppins_700Bold",
  /** Platform fallback. */
  fallback: "Roboto",
} as const;

/** Plain family name, useful outside Expo (e.g. bare RN / web). */
export const fontFamilyName = "Poppins" as const;

export const fontWeight = {
  regular: "400",
  medium: "500",
  semiBold: "600",
  bold: "700",
} as const;

export const fontSize = {
  caption: 12,
  small: 13,
  body: 14,
  bodyLarge: 16,
  subtitle: 18,
  title: 20,
  h3: 24,
  h2: 28,
  h1: 32,
  display: 40,
} as const;

export const lineHeight = {
  caption: 16,
  small: 18,
  body: 20,
  bodyLarge: 24,
  subtitle: 26,
  title: 28,
  h3: 32,
  h2: 36,
  h1: 40,
  display: 48,
} as const;

/**
 * Semantic text presets. Mix a preset into a `TextStyle`.
 * `bold`/`semiBold` are reserved for logo/H1 and titles/buttons/prices.
 */
export const textStyles = {
  display: { fontFamily: fontFamily.bold, fontSize: fontSize.display, lineHeight: lineHeight.display },
  h1: { fontFamily: fontFamily.bold, fontSize: fontSize.h1, lineHeight: lineHeight.h1 },
  h2: { fontFamily: fontFamily.bold, fontSize: fontSize.h2, lineHeight: lineHeight.h2 },
  h3: { fontFamily: fontFamily.semiBold, fontSize: fontSize.h3, lineHeight: lineHeight.h3 },
  title: { fontFamily: fontFamily.semiBold, fontSize: fontSize.title, lineHeight: lineHeight.title },
  subtitle: { fontFamily: fontFamily.semiBold, fontSize: fontSize.subtitle, lineHeight: lineHeight.subtitle },
  body: { fontFamily: fontFamily.regular, fontSize: fontSize.bodyLarge, lineHeight: lineHeight.bodyLarge },
  bodySmall: { fontFamily: fontFamily.regular, fontSize: fontSize.body, lineHeight: lineHeight.body },
  caption: { fontFamily: fontFamily.regular, fontSize: fontSize.caption, lineHeight: lineHeight.caption },
  label: { fontFamily: fontFamily.medium, fontSize: fontSize.body, lineHeight: lineHeight.body },
  button: { fontFamily: fontFamily.semiBold, fontSize: fontSize.bodyLarge, lineHeight: lineHeight.bodyLarge },
  price: { fontFamily: fontFamily.semiBold, fontSize: fontSize.subtitle, lineHeight: lineHeight.subtitle },
} as const;

/* ------------------------------------------------------------------ */
/* Spacing / radius / sizing (numeric for React Native)                */
/* ------------------------------------------------------------------ */

export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 48,
  massive: 64,
} as const;

export const radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
  circle: 9999,
} as const;

export const controlHeight = {
  small: 36,
  medium: 46,
  large: 54,
  iconCircle: 44,
  fab: 56,
} as const;

export const iconSize = {
  xs: 14,
  sm: 18,
  md: 22,
  lg: 26,
  xl: 32,
} as const;

export const borderWidth = {
  hairline: 1,
  thin: 1.5,
  thick: 2,
} as const;

/** Minimum digital width for the brand mark, per the brand manual. */
export const LOGO_MIN_WIDTH = 40 as const;

/* ------------------------------------------------------------------ */
/* Shadows (React Native compatible)                                   */
/* ------------------------------------------------------------------ */

export interface UniShadow {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface UniShadows {
  card: UniShadow;
  elevated: UniShadow;
  modal: UniShadow;
  floating: UniShadow;
}

const buildShadow = (
  color: string,
  opacity: number,
  radiusValue: number,
  offsetY: number,
  elevation: number,
): UniShadow => ({
  shadowColor: color,
  shadowOffset: { width: 0, height: offsetY },
  shadowOpacity: opacity,
  shadowRadius: radiusValue,
  elevation,
});

/* ------------------------------------------------------------------ */
/* Semantic themes                                                     */
/* ------------------------------------------------------------------ */

export interface UniThemeColors {
  primary: string;
  primaryHover: string;
  primaryPressed: string;
  primaryRgb: string;
  primarySoft: string;
  secondary: string;
  onPrimary: string;
  onAccentSoft: string;

  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;

  border: string;
  borderStrong: string;
  borderFocus: string;

  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  /** Always-light text for use on dark navy surfaces. */
  textOnDarkPrimary: string;
  textOnDarkSecondary: string;

  accentSoft: string;
  accentSoftText: string;

  overlay: string;
  error: string;
  onError: string;
  success: string;
  warning: string;
  info: string;

  disabledBg: string;
  disabledText: string;
  skeleton: string;
  online: string;
}

export interface UniTheme {
  mode: ThemeMode;
  isDark: boolean;
  colors: UniThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  controlHeight: typeof controlHeight;
  iconSize: typeof iconSize;
  borderWidth: typeof borderWidth;
  fonts: typeof fontFamily;
  fontFamilyName: typeof fontFamilyName;
  fontWeight: typeof fontWeight;
  fontSize: typeof fontSize;
  lineHeight: typeof lineHeight;
  textStyles: typeof textStyles;
  shadows: UniShadows;
}

const lightColors: UniThemeColors = {
  primary: palette.primary,
  primaryHover: palette.primaryHover,
  primaryPressed: palette.primaryPressed,
  primaryRgb: palette.primaryRgb,
  primarySoft: palette.accentSoft,
  secondary: palette.secondaryDark,
  onPrimary: palette.white,
  onAccentSoft: palette.secondaryDark,

  background: palette.bgLight,
  surface: palette.surfaceLight,
  surfaceElevated: palette.surfaceLight,
  surfaceMuted: palette.neutral200,

  border: palette.neutral300,
  borderStrong: palette.neutral400,
  borderFocus: palette.primary,

  textPrimary: palette.secondaryDark,
  textSecondary: palette.neutral700,
  textMuted: palette.neutral600,
  textInverse: palette.white,
  textOnDarkPrimary: palette.darkTextPrimary,
  textOnDarkSecondary: palette.darkTextSecondary,

  accentSoft: palette.accentSoft,
  accentSoftText: palette.primaryPressed,

  overlay: "rgba(26, 37, 48, 0.55)",
  error: palette.error,
  onError: palette.white,
  success: palette.success,
  warning: palette.warning,
  info: palette.info,

  disabledBg: palette.neutral300,
  disabledText: palette.neutral500,
  skeleton: palette.neutral200,
  online: palette.success,
};

const darkColors: UniThemeColors = {
  primary: palette.primary,
  primaryHover: palette.primaryHover,
  primaryPressed: palette.primaryPressed,
  primaryRgb: palette.primaryRgb,
  primarySoft: "#3A2A22",
  secondary: palette.secondaryDark,
  onPrimary: palette.white,
  onAccentSoft: palette.secondaryDark,

  /* Mandatory dark base: #1A2530 (never #000000). */
  background: palette.secondaryDark,
  surface: palette.surfaceDark,
  surfaceElevated: palette.surfaceDarkElevated,
  surfaceMuted: "#1F2C39",

  border: "#35485C",
  borderStrong: "#4A6076",
  borderFocus: palette.primary,

  textPrimary: palette.darkTextPrimary,
  textSecondary: palette.darkTextSecondary,
  textMuted: "#8A98A6",
  textInverse: palette.secondaryDark,
  textOnDarkPrimary: palette.darkTextPrimary,
  textOnDarkSecondary: palette.darkTextSecondary,

  accentSoft: palette.accentSoft,
  accentSoftText: palette.secondaryDark,

  overlay: "rgba(10, 16, 22, 0.72)",
  error: palette.errorDark,
  onError: palette.white,
  success: palette.successDark,
  warning: palette.warningDark,
  info: palette.infoDark,

  disabledBg: palette.surfaceDarkElevated,
  disabledText: "#6B7A88",
  skeleton: "#2A3A4A",
  online: palette.successDark,
};

const lightShadows: UniShadows = {
  card: buildShadow(palette.secondaryDark, 0.08, 10, 2, 2),
  elevated: buildShadow(palette.secondaryDark, 0.12, 18, 6, 5),
  modal: buildShadow(palette.secondaryDark, 0.18, 28, 10, 12),
  floating: buildShadow(palette.secondaryDark, 0.2, 16, 6, 8),
};

const darkShadows: UniShadows = {
  card: buildShadow(palette.ink, 0.4, 10, 2, 2),
  elevated: buildShadow(palette.ink, 0.5, 18, 6, 6),
  modal: buildShadow(palette.ink, 0.6, 28, 10, 14),
  floating: buildShadow(palette.ink, 0.55, 16, 6, 10),
};

const shared = {
  spacing,
  radius,
  controlHeight,
  iconSize,
  borderWidth,
  fonts: fontFamily,
  fontFamilyName,
  fontWeight,
  fontSize,
  lineHeight,
  textStyles,
} as const;

export const lightTheme: UniTheme = {
  mode: "light",
  isDark: false,
  colors: lightColors,
  shadows: lightShadows,
  ...shared,
};

export const darkTheme: UniTheme = {
  mode: "dark",
  isDark: true,
  colors: darkColors,
  shadows: darkShadows,
  ...shared,
};

export const themes: Record<ThemeMode, UniTheme> = {
  light: lightTheme,
  dark: darkTheme,
};

export const getTheme = (mode: ThemeMode = "light"): UniTheme => themes[mode];

/** @deprecated Use `lightTheme` / `getTheme("light")`. Kept for web back-compat. */
export const uniroomieTokens = lightTheme;
