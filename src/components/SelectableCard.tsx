import type { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { AnimatedPressable } from "./AnimatedPressable";
import { Icon, type UniIconName } from "./Icon";

export interface SelectableCardProps {
  title?: string;
  description?: string;
  icon?: UniIconName;
  /** Shown as the selected check / active orange border. */
  selected?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Elevated, selectable container. Used for role selection (Estudiante /
 * Arrendador), gender, preferences, etc. Active border is `#FC5D1F`.
 */
export function SelectableCard({
  title,
  description,
  icon,
  selected = false,
  onPress,
  disabled = false,
  children,
  style,
  accessibilityLabel,
}: SelectableCardProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, iconSize, fonts, borderWidth } = theme;

  return (
    <AnimatedPressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={accessibilityLabel ?? title}
      style={[
        styles.container,
        {
          borderRadius: radius.lg,
          padding: spacing.lg,
          borderWidth: selected ? borderWidth.thick : borderWidth.hairline,
          borderColor: selected ? colors.primary : colors.border,
          backgroundColor: selected ? colors.surface : colors.surface,
          opacity: disabled ? 0.6 : 1,
        },
        theme.shadows.card,
        style,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.leading}>
          {icon ? (
            <View
              style={[
                styles.iconWrap,
                {
                  borderRadius: radius.md,
                  backgroundColor: selected ? colors.primary : colors.accentSoft,
                },
              ]}
            >
              <Icon
                name={icon}
                size={iconSize.md}
                color={selected ? colors.onPrimary : colors.onAccentSoft}
              />
            </View>
          ) : null}
          <View style={styles.textBlock}>
            {title ? (
              <Text
                style={{
                  color: colors.textPrimary,
                  fontFamily: fonts.semiBold,
                  fontSize: fontSize.bodyLarge,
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
                  fontSize: fontSize.small,
                  marginTop: 2,
                }}
              >
                {description}
              </Text>
            ) : null}
          </View>
        </View>
        <View
          style={[
            styles.indicator,
            {
              borderWidth: selected ? 0 : borderWidth.thin,
              borderColor: colors.borderStrong,
              backgroundColor: selected ? colors.primary : "transparent",
            },
          ]}
        >
          {selected ? <Icon name="checkmark" size={14} color={colors.onPrimary} /> : null}
        </View>
      </View>
      {children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  leading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  iconWrap: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    flex: 1,
  },
  indicator: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
});
