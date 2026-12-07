import { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Icon } from "./Icon";

export interface ThemeToggleButtonProps {
  /** Height of the switch. Width is twice the height. Defaults to 30. */
  size?: number;
  showLabel?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Animated light/dark switch. Exposed to a11y as `accessibilityRole="switch"`. */
export function ThemeToggleButton({
  size = 30,
  showLabel = false,
  style,
}: ThemeToggleButtonProps) {
  const { theme, isDark, toggleMode } = useUniTheme();
  const { colors, spacing, fontSize, fonts } = theme;
  const progress = useRef(new Animated.Value(isDark ? 1 : 0)).current;
  const trackWidth = size * 2;
  const thumbSize = size - 4;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: isDark ? 1 : 0,
      useNativeDriver: true,
      speed: 24,
      bounciness: 6,
    }).start();
  }, [isDark, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [2, trackWidth - thumbSize - 2],
  });

  return (
    <View style={[styles.row, { gap: spacing.sm }, style]}>
      <Pressable
        onPress={toggleMode}
        accessibilityRole="switch"
        accessibilityState={{ checked: isDark }}
        accessibilityLabel={isDark ? "Modo oscuro activado" : "Modo claro activado"}
        hitSlop={6}
      >
        <View
          style={[
            styles.track,
            {
              width: trackWidth,
              height: size,
              borderRadius: size / 2,
              backgroundColor: colors.surfaceMuted,
              borderColor: colors.border,
              padding: 2,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.thumb,
              {
                width: thumbSize,
                height: thumbSize,
                borderRadius: thumbSize / 2,
                backgroundColor: colors.primary,
                transform: [{ translateX }],
              },
            ]}
          >
            <Icon
              name={isDark ? "moon" : "sunny"}
              size={thumbSize * 0.6}
              color={colors.onPrimary}
            />
          </Animated.View>
        </View>
      </Pressable>
      {showLabel ? (
        <Text
          style={{
            color: colors.textSecondary,
            fontFamily: fonts.medium,
            fontSize: fontSize.body,
          }}
        >
          {isDark ? "Modo oscuro" : "Modo claro"}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  track: {
    justifyContent: "center",
    borderWidth: 1,
  },
  thumb: {
    alignItems: "center",
    justifyContent: "center",
  },
});
