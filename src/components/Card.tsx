import type { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { AnimatedPressable } from "./AnimatedPressable";

export type CardVariant = "default" | "outlined" | "elevated";

export interface CardProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  headerRight?: ReactNode;
  variant?: CardVariant;
  padding?: number;
  onPress?: PressableProps["onPress"];
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function Card({
  title,
  description,
  children,
  headerRight,
  variant = "default",
  padding,
  onPress,
  disabled = false,
  style,
  accessibilityLabel,
}: CardProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts, borderWidth } = theme;
  const isInteractive = Boolean(onPress);

  const surfaceStyle: ViewStyle = {
    borderRadius: radius.lg,
    padding: padding ?? spacing.lg,
    backgroundColor: variant === "elevated" ? colors.surfaceElevated : colors.surface,
    borderWidth: variant === "outlined" ? borderWidth.hairline : 0,
    borderColor: colors.border,
    ...(variant === "elevated" ? theme.shadows.elevated : theme.shadows.card),
    opacity: disabled ? 0.6 : 1,
  };

  const content = (
    <>
      {(title || description || headerRight) && (
        <View style={styles.header}>
          <View style={styles.headerText}>
            {title ? (
              <Text
                style={{
                  color: colors.textPrimary,
                  fontFamily: fonts.semiBold,
                  fontSize: fontSize.title,
                }}
              >
                {title}
              </Text>
            ) : null}
            {description ? (
              <Text
                style={{
                  color: colors.textMuted,
                  fontFamily: fonts.regular,
                  fontSize: fontSize.body,
                  marginTop: 2,
                }}
              >
                {description}
              </Text>
            ) : null}
          </View>
          {headerRight}
        </View>
      )}
      {children}
    </>
  );

  if (isInteractive) {
    return (
      <AnimatedPressable
        onPress={disabled ? undefined : onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? title}
        accessibilityState={{ disabled }}
        style={[surfaceStyle, style]}
      >
        {content}
      </AnimatedPressable>
    );
  }

  return <View style={[surfaceStyle, style]}>{content}</View>;
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 8,
  },
  headerText: {
    flex: 1,
  },
});
