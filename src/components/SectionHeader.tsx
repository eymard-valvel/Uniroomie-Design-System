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

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Renders the title uppercased with letter spacing. */
  uppercase?: boolean;
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
}

/** Section title (Bold/SemiBold) with optional subtitle and trailing action. */
export function SectionHeader({
  title,
  subtitle,
  uppercase = false,
  action,
  style,
  titleStyle,
}: SectionHeaderProps) {
  const { theme } = useUniTheme();
  const { colors, fontSize, fonts, spacing } = theme;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.textBlock}>
        <Text
          accessibilityRole="header"
          style={[
            {
              color: colors.textPrimary,
              fontFamily: uppercase ? fonts.bold : fonts.semiBold,
              fontSize: fontSize.h3,
              letterSpacing: uppercase ? 0.8 : 0,
              textTransform: uppercase ? "uppercase" : "none",
            },
            titleStyle,
          ]}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text
            style={{
              color: colors.textMuted,
              fontFamily: fonts.regular,
              fontSize: fontSize.body,
              marginTop: spacing.xxs,
            }}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      {action ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  textBlock: {
    flex: 1,
  },
  action: {
    alignItems: "flex-end",
  },
});
