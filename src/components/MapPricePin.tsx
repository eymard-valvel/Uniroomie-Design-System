import {
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { AnimatedPressable } from "./AnimatedPressable";

export interface MapPricePinProps {
  /** Numeric price (formatted with thousands separators) or a raw label. */
  price: number | string;
  currencySymbol?: string;
  /** `primary` = orange pill, `dark` = navy pill with orange border. */
  variant?: "primary" | "dark";
  selected?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const formatCompact = (value: number, symbol: string): string => {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  return `${symbol}${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
};

/** Floating price pill used on the map. */
export function MapPricePin({
  price,
  currencySymbol = "$",
  variant = "primary",
  selected = false,
  onPress,
  style,
  accessibilityLabel,
}: MapPricePinProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts, borderWidth } = theme;

  const isPrimary = variant === "primary";
  const backgroundColor = isPrimary ? colors.primary : colors.secondary;
  const textColor = isPrimary ? colors.onPrimary : colors.textOnDarkPrimary;
  const label = typeof price === "number" ? formatCompact(price, currencySymbol) : price;

  return (
    <AnimatedPressable
      onPress={onPress}
      pressScale={0.94}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[
        styles.pin,
        {
          borderRadius: radius.pill,
          paddingVertical: spacing.xs + 2,
          paddingHorizontal: spacing.md,
          backgroundColor,
          borderWidth: isPrimary ? (selected ? 2 : 0) : borderWidth.thin,
          borderColor: isPrimary ? colors.onPrimary : colors.primary,
        },
        theme.shadows.floating,
        style,
      ]}
    >
      <Text
        style={{
          color: textColor,
          fontFamily: fonts.semiBold,
          fontSize: fontSize.body,
        }}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  pin: {
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
  },
});
