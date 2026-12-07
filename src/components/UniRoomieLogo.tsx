import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { LOGO_MIN_WIDTH, palette } from "../tokens";

export type LogoVariant = "icon" | "horizontal" | "slogan";

export interface UniRoomieLogoProps {
  variant?: LogoVariant;
  /** Mark size in px. Clamped to the brand minimum of 40px. */
  size?: number;
  /** Butterfly wings color. Defaults to official `#FC5D1F`. */
  color?: string;
  /** House / body color. Defaults to `#1A2530`. */
  accentColor?: string;
  /** Wordmark color. Defaults to the active theme's primary text color. */
  textColor?: string;
  sloganColor?: string;
  /** Force the slogan below the wordmark in the horizontal variant. */
  showSlogan?: boolean;
  slogan?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const DEFAULT_SLOGAN = "Sin preocuparse de donde vivir";

interface MonarchMarkProps {
  size: number;
  color: string;
  accentColor: string;
}

/**
 * Stylized monarch butterfly with an integrated house, built only with RN
 * Views (no SVG dependency). Brand mark color is `#FC5D1F` by default.
 */
function MonarchMark({ size: s, color, accentColor }: MonarchMarkProps) {
  return (
    <View style={{ width: s, height: s }}>
      {/* Upper wings */}
      <View
        style={{
          position: "absolute",
          left: s * 0.04,
          top: s * 0.1,
          width: s * 0.38,
          height: s * 0.46,
          borderRadius: s * 0.19,
          backgroundColor: color,
          opacity: 0.92,
          transform: [{ rotate: "-28deg" }],
        }}
      />
      <View
        style={{
          position: "absolute",
          right: s * 0.04,
          top: s * 0.1,
          width: s * 0.38,
          height: s * 0.46,
          borderRadius: s * 0.19,
          backgroundColor: color,
          opacity: 0.92,
          transform: [{ rotate: "28deg" }],
        }}
      />
      {/* Lower wings */}
      <View
        style={{
          position: "absolute",
          left: s * 0.1,
          bottom: s * 0.06,
          width: s * 0.32,
          height: s * 0.36,
          borderRadius: s * 0.16,
          backgroundColor: color,
          opacity: 0.72,
          transform: [{ rotate: "-16deg" }],
        }}
      />
      <View
        style={{
          position: "absolute",
          right: s * 0.1,
          bottom: s * 0.06,
          width: s * 0.32,
          height: s * 0.36,
          borderRadius: s * 0.16,
          backgroundColor: color,
          opacity: 0.72,
          transform: [{ rotate: "16deg" }],
        }}
      />
      {/* Body */}
      <View
        style={{
          position: "absolute",
          left: s * 0.46,
          top: s * 0.16,
          width: s * 0.08,
          height: s * 0.64,
          borderRadius: s * 0.04,
          backgroundColor: accentColor,
        }}
      />
      {/* Integrated house */}
      <View
        style={{
          position: "absolute",
          left: s * 0.36,
          top: s * 0.44,
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: s * 0.13,
            borderRightWidth: s * 0.13,
            borderBottomWidth: s * 0.11,
            borderLeftColor: "transparent",
            borderRightColor: "transparent",
            borderBottomColor: accentColor,
          }}
        />
        <View
          style={{
            width: s * 0.19,
            height: s * 0.14,
            marginTop: -1,
            backgroundColor: accentColor,
          }}
        />
      </View>
    </View>
  );
}

/**
 * UniRoomie logo. Variants: `icon`, `horizontal` and `slogan`. The slogan is
 * never rendered without the mark. Respect area ≈ internal house door width.
 */
export function UniRoomieLogo({
  variant = "horizontal",
  size = LOGO_MIN_WIDTH,
  color = palette.primary,
  accentColor = palette.secondaryDark,
  textColor,
  sloganColor,
  showSlogan = false,
  slogan = DEFAULT_SLOGAN,
  style,
  accessibilityLabel,
}: UniRoomieLogoProps) {
  const { theme } = useUniTheme();
  const markSize = Math.max(size, LOGO_MIN_WIDTH);
  const respect = markSize * 0.16;
  const resolvedTextColor = textColor ?? theme.colors.textPrimary;
  const resolvedSloganColor = sloganColor ?? theme.colors.textMuted;
  const wordmarkSize = markSize * 0.52;
  const sloganSize = Math.max(markSize * 0.26, 11);

  const mark = (
    <MonarchMark size={markSize} color={color} accentColor={accentColor} />
  );

  const wordmark = (
    <Text
      style={{
        fontFamily: theme.fonts.bold,
        fontSize: wordmarkSize,
      }}
      numberOfLines={1}
    >
      <Text style={{ color }}>Uni</Text>
      <Text style={{ color: resolvedTextColor }}>Roomie</Text>
    </Text>
  );

  const sloganText = (center: boolean) => (
    <Text
      style={{
        color: resolvedSloganColor,
        fontFamily: theme.fonts.regular,
        fontSize: sloganSize,
        textAlign: center ? "center" : "left",
      }}
    >
      {slogan}
    </Text>
  );

  let content;
  if (variant === "icon") {
    content = mark;
  } else if (variant === "slogan") {
    content = (
      <View style={[styles.inline, { gap: respect / 2 }]}>
        {mark}
        <View style={{ justifyContent: "center" }}>
          {wordmark}
          {sloganText(false)}
        </View>
      </View>
    );
  } else {
    content = (
      <View style={[styles.inline, { gap: respect / 2 }]}>
        {mark}
        <View style={{ justifyContent: "center" }}>
          {wordmark}
          {showSlogan ? sloganText(false) : null}
        </View>
      </View>
    );
  }

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel ?? `UniRoomie. ${DEFAULT_SLOGAN}`}
      style={[{ padding: respect / 2 }, style]}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  inline: {
    flexDirection: "row",
    alignItems: "center",
  },
});
