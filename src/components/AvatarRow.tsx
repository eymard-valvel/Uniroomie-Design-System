import type { ReactNode } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Icon } from "./Icon";

export interface AvatarRowProps {
  name: string;
  subtitle?: string;
  avatarUri?: string;
  size?: number;
  verified?: boolean;
  online?: boolean;
  onPress?: () => void;
  /** Right slot; when omitted an interactive chevron is shown if `onPress`. */
  right?: ReactNode;
  showChevron?: boolean;
  style?: StyleProp<ViewStyle>;
}

const initialsFrom = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

/** Profile / host row with a circular avatar. */
export function AvatarRow({
  name,
  subtitle,
  avatarUri,
  size = 48,
  verified = false,
  online = false,
  onPress,
  right,
  showChevron,
  style,
}: AvatarRowProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, fontSize, fonts } = theme;
  const chevronVisible = showChevron ?? Boolean(onPress);

  const body = (
    <View style={[styles.row, { gap: spacing.md }, style]}>
      <View style={{ width: size, height: size }}>
        {avatarUri ? (
          <Image
            source={{ uri: avatarUri }}
            style={{ width: size, height: size, borderRadius: size / 2 }}
          />
        ) : (
          <View
            style={[
              styles.fallback,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                backgroundColor: colors.accentSoft,
              },
            ]}
          >
            <Text
              style={{
                color: colors.onAccentSoft,
                fontFamily: fonts.semiBold,
                fontSize: size * 0.36,
              }}
            >
              {initialsFrom(name)}
            </Text>
          </View>
        )}
        {online ? (
          <View
            style={[
              styles.onlineDot,
              {
                backgroundColor: colors.online,
                borderColor: colors.surface,
                width: size * 0.28,
                height: size * 0.28,
                borderRadius: size * 0.14,
              },
            ]}
          />
        ) : null}
      </View>

      <View style={styles.textBlock}>
        <View style={styles.nameRow}>
          <Text
            numberOfLines={1}
            style={{
              color: colors.textPrimary,
              fontFamily: fonts.semiBold,
              fontSize: fontSize.bodyLarge,
            }}
          >
            {name}
          </Text>
          {verified ? (
            <Icon name="checkmark-circle" size={theme.iconSize.sm} color={colors.primary} />
          ) : null}
        </View>
        {subtitle ? (
          <Text
            numberOfLines={1}
            style={{
              color: colors.textMuted,
              fontFamily: fonts.regular,
              fontSize: fontSize.body,
              marginTop: 1,
            }}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {right ??
        (chevronVisible ? (
          <Icon name="chevron-forward" size={theme.iconSize.sm} color={colors.textMuted} />
        ) : null)}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={name}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
      >
        {body}
      </Pressable>
    );
  }

  return body;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  fallback: {
    alignItems: "center",
    justifyContent: "center",
  },
  onlineDot: {
    position: "absolute",
    right: 0,
    bottom: 0,
    borderWidth: 2,
  },
  textBlock: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});
