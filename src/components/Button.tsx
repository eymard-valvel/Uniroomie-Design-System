import type { ReactNode } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { AnimatedPressable } from "./AnimatedPressable";
import { Icon, type UniIconName } from "./Icon";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "iconCircle"
  | "fab";

export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps
  extends Omit<PressableProps, "style" | "children"> {
  /** Text label. For `iconCircle`/`fab` it is optional. */
  label?: string;
  /** Custom content; takes precedence over `label` when provided. */
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows an ActivityIndicator and blocks presses. */
  loading?: boolean;
  icon?: UniIconName;
  iconRight?: UniIconName;
  /** Expands to the full available width. */
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Style applied to the outer pressable (e.g. `{ flex: 1 }`). */
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  /** Accessibility label override (defaults to `label`). */
  accessibilityLabel?: string;
}

export function Button({
  label,
  children,
  variant = "primary",
  size = "medium",
  loading = false,
  icon,
  iconRight,
  fullWidth = false,
  style,
  containerStyle,
  textStyle,
  disabled = false,
  accessibilityLabel,
  onPress,
  ...rest
}: ButtonProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, controlHeight, fontSize, iconSize, fonts } = theme;
  const isDisabled = Boolean(disabled) || loading;
  const isIconOnly = variant === "iconCircle" || variant === "fab";

  const metric =
    size === "small"
      ? { height: controlHeight.small, paddingHorizontal: spacing.md, font: fontSize.body, icon: iconSize.sm }
      : size === "large"
        ? { height: controlHeight.large, paddingHorizontal: spacing.xl, font: fontSize.subtitle, icon: iconSize.md }
        : { height: controlHeight.medium, paddingHorizontal: spacing.lg, font: fontSize.bodyLarge, icon: iconSize.sm };

  const backgroundColor =
    variant === "primary" || variant === "fab"
      ? colors.primary
      : variant === "secondary"
        ? colors.accentSoft
        : variant === "destructive"
          ? colors.error
          : variant === "iconCircle"
            ? colors.surface
            : "transparent";

  const borderColor =
    variant === "outline"
      ? colors.primary
      : variant === "iconCircle"
        ? colors.border
        : "transparent";

  const contentColor =
    variant === "primary" || variant === "fab"
      ? colors.onPrimary
      : variant === "secondary"
        ? colors.onAccentSoft
        : variant === "destructive"
          ? colors.onError
          : variant === "outline"
            ? colors.primary
            : colors.textPrimary;

  const finalBackground = isDisabled ? colors.disabledBg : backgroundColor;
  const finalBorder = isDisabled ? colors.disabledBg : borderColor;
  const finalContent = isDisabled ? colors.disabledText : contentColor;

  const shadowStyle =
    variant === "fab" && !isDisabled
      ? theme.shadows.floating
      : variant === "iconCircle" && !isDisabled
        ? theme.shadows.card
        : undefined;

  const dynamicStyle: ViewStyle = {
    height: isIconOnly ? (variant === "fab" ? controlHeight.fab : controlHeight.iconCircle) : metric.height,
    minWidth: isIconOnly ? (variant === "fab" ? controlHeight.fab : controlHeight.iconCircle) : undefined,
    width: isIconOnly ? (variant === "fab" ? controlHeight.fab : controlHeight.iconCircle) : undefined,
    paddingHorizontal: isIconOnly ? 0 : metric.paddingHorizontal,
    borderRadius: isIconOnly ? radius.circle : radius.md,
    backgroundColor: finalBackground,
    borderColor: finalBorder,
    borderWidth: variant === "outline" || variant === "iconCircle" ? theme.borderWidth.thin : 0,
    alignSelf: fullWidth ? "stretch" : "flex-start",
    opacity: isDisabled ? 0.85 : 1,
    ...shadowStyle,
  };

  const content =
    loading ? (
      <ActivityIndicator size="small" color={finalContent} />
    ) : (
      <>
        {icon ? <Icon name={icon} size={metric.icon} color={finalContent} /> : null}
        {!isIconOnly && (children ?? (label ? (
          <Text
            numberOfLines={1}
            style={[
              styles.label,
              {
                color: finalContent,
                fontFamily: fonts.semiBold,
                fontSize: metric.font,
              },
              textStyle,
            ]}
          >
            {label}
          </Text>
        ) : null))}
        {iconRight ? <Icon name={iconRight} size={metric.icon} color={finalContent} /> : null}
      </>
    );

  return (
    <AnimatedPressable
      {...rest}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={isDisabled ? undefined : onPress}
      style={[styles.base, dynamicStyle, style]}
      containerStyle={[fullWidth ? styles.fullWidth : undefined, containerStyle]}
    >
      <View style={styles.content}>{content}</View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
  },
  fullWidth: {
    alignSelf: "stretch",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  label: {
    includeFontPadding: false,
    textAlign: "center",
  },
});
