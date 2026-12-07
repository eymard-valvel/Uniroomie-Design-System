import type { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral";

export type BadgeSize = "small" | "medium";

export interface BadgeProps {
  label?: string;
  /** When provided, renders the count (clamped to `max`). */
  count?: number;
  max?: number;
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Renders only a status dot. */
  dot?: boolean;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

/**
 * Status labels ("Activa", "Pendiente") and counters for filters /
 * notifications. `primary` is reserved for critical badges.
 */
export function Badge({
  label,
  count,
  max = 99,
  variant = "primary",
  size = "small",
  dot = false,
  icon,
  style,
  textStyle,
}: BadgeProps) {
  const { theme } = useUniTheme();
  const { colors, radius, fontSize, fonts, spacing } = theme;

  const { backgroundColor, textColor } = (() => {
    switch (variant) {
      case "primary":
        return { backgroundColor: colors.primary, textColor: colors.onPrimary };
      case "secondary":
        return { backgroundColor: colors.accentSoft, textColor: colors.onAccentSoft };
      case "success":
        return { backgroundColor: colors.success, textColor: colors.onError };
      case "warning":
        return { backgroundColor: colors.warning, textColor: colors.onAccentSoft };
      case "error":
        return { backgroundColor: colors.error, textColor: colors.onError };
      case "info":
        return { backgroundColor: colors.info, textColor: colors.onError };
      case "neutral":
      default:
        return { backgroundColor: colors.surfaceMuted, textColor: colors.textSecondary };
    }
  })();

  const resolvedLabel =
    count !== undefined ? (count > max ? `${max}+` : String(count)) : label;

  const compact = size === "small";

  if (dot) {
    return (
      <View
        style={[
          styles.dot,
          { backgroundColor, width: compact ? 8 : 10, height: compact ? 8 : 10 },
          style,
        ]}
      />
    );
  }

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor,
          borderRadius: radius.pill,
          paddingHorizontal: compact ? spacing.sm : spacing.md,
          minHeight: compact ? 20 : 26,
        },
        style,
      ]}
    >
      {icon}
      {resolvedLabel ? (
        <Text
          numberOfLines={1}
          style={[
            {
              color: textColor,
              fontFamily: fonts.semiBold,
              fontSize: compact ? fontSize.caption : fontSize.small,
            },
            textStyle,
          ]}
        >
          {resolvedLabel}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    gap: 4,
  },
  dot: {
    borderRadius: 999,
  },
});
