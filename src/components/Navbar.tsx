import type { ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Icon, type UniIconName } from "./Icon";

export interface NavbarProps {
  title?: string;
  subtitle?: string;
  leftIcon?: UniIconName;
  onLeftPress?: () => void;
  rightIcon?: UniIconName;
  onRightPress?: () => void;
  left?: ReactNode;
  right?: ReactNode;
  /** Centers the title between the two action slots. */
  centerTitle?: boolean;
  variant?: "surface" | "transparent" | "primary";
  style?: StyleProp<ViewStyle>;
}

/** Top app bar: back / notifications, title and trailing actions. */
export function Navbar({
  title,
  subtitle,
  leftIcon,
  onLeftPress,
  rightIcon,
  onRightPress,
  left,
  right,
  centerTitle = false,
  variant = "surface",
  style,
}: NavbarProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, fontSize, fonts, borderWidth } = theme;

  const isPrimary = variant === "primary";
  const backgroundColor =
    variant === "primary" ? colors.primary : variant === "transparent" ? "transparent" : colors.surface;
  const contentColor = isPrimary ? colors.onPrimary : colors.textPrimary;
  const mutedColor = isPrimary ? colors.onPrimary : colors.textMuted;

  const leftContent =
    left ??
    (leftIcon ? (
      <Pressable
        onPress={onLeftPress}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Volver"
        style={styles.action}
      >
        <Icon name={leftIcon} size={theme.iconSize.md} color={contentColor} />
      </Pressable>
    ) : null);

  const rightContent =
    right ??
    (rightIcon ? (
      <Pressable
        onPress={onRightPress}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Acción"
        style={styles.action}
      >
        <Icon name={rightIcon} size={theme.iconSize.md} color={contentColor} />
      </Pressable>
    ) : null);

  return (
    <View
      accessibilityRole="header"
      style={[
        styles.bar,
        {
          backgroundColor,
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
          borderBottomWidth: variant === "surface" ? borderWidth.hairline : 0,
          borderBottomColor: colors.border,
        },
        style,
      ]}
    >
      <View style={styles.side}>{leftContent}</View>
      <View style={[styles.titleBlock, centerTitle ? styles.center : undefined]}>
        {title ? (
          <Text
            numberOfLines={1}
            style={{
              color: contentColor,
              fontFamily: fonts.semiBold,
              fontSize: fontSize.subtitle,
              textAlign: centerTitle ? "center" : "left",
            }}
          >
            {title}
          </Text>
        ) : null}
        {subtitle ? (
          <Text
            numberOfLines={1}
            style={{
              color: mutedColor,
              fontFamily: fonts.regular,
              fontSize: fontSize.small,
              textAlign: centerTitle ? "center" : "left",
            }}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={[styles.side, styles.rightSide]}>{rightContent}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: "100%",
  },
  side: {
    minWidth: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  rightSide: {
    alignItems: "flex-end",
  },
  titleBlock: {
    flex: 1,
  },
  center: {
    alignItems: "center",
  },
  action: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
