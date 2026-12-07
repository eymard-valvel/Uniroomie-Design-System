import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Button } from "./Button";
import { Icon, type UniIconName } from "./Icon";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: UniIconName;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}

/** Standardized empty-list view. */
export function EmptyState({
  title,
  description,
  icon = "file-tray-outline",
  actionLabel,
  onAction,
  style,
}: EmptyStateProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts } = theme;

  return (
    <View style={[styles.container, { padding: spacing.xxl }, style]}>
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: colors.accentSoft, borderRadius: radius.circle },
        ]}
      >
        <Icon name={icon} size={theme.iconSize.xl} color={colors.primary} />
      </View>
      <Text
        style={{
          color: colors.textPrimary,
          fontFamily: fonts.semiBold,
          fontSize: fontSize.subtitle,
          textAlign: "center",
          marginTop: spacing.lg,
        }}
      >
        {title}
      </Text>
      {description ? (
        <Text
          style={{
            color: colors.textMuted,
            fontFamily: fonts.regular,
            fontSize: fontSize.bodyLarge,
            lineHeight: fontSize.bodyLarge * 1.4,
            textAlign: "center",
            marginTop: spacing.sm,
          }}
        >
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          onPress={onAction}
          variant="primary"
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  iconCircle: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  action: {
    marginTop: 20,
  },
});
