import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Icon } from "./Icon";

export interface RatingStarsProps {
  /** Current rating, supports halves (e.g. `4.5`). */
  value: number;
  max?: number;
  size?: number;
  /** Enables tapping to pick `1..max`. */
  interactive?: boolean;
  onChange?: (value: number) => void;
  showValue?: boolean;
  reviewCount?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

/** Read-only (with half stars) or interactive 1..5 rating. */
export function RatingStars({
  value,
  max = 5,
  size,
  interactive = false,
  onChange,
  showValue = false,
  reviewCount,
  color,
  style,
}: RatingStarsProps) {
  const { theme } = useUniTheme();
  const { colors, fontSize, fonts, iconSize } = theme;
  const starSize = size ?? iconSize.sm;
  const starColor = color ?? colors.warning;
  const clamped = Math.max(0, Math.min(value, max));

  return (
    <View style={[styles.row, style]} accessibilityLabel={`Calificación ${clamped} de ${max}`}>
      <View style={styles.stars}>
        {Array.from({ length: max }, (_, index) => {
          const diff = clamped - index;
          const name =
            diff >= 1 ? "star" : diff >= 0.5 ? "star-half" : "star-outline";
          const star = (
            <Icon name={name} size={starSize} color={starColor} />
          );
          if (!interactive) {
            return <View key={index}>{star}</View>;
          }
          return (
            <Pressable
              key={index}
              onPress={() => onChange?.(index + 1)}
              hitSlop={4}
              accessibilityRole="button"
              accessibilityLabel={`Calificar con ${index + 1} estrellas`}
            >
              {star}
            </Pressable>
          );
        })}
      </View>

      {showValue ? (
        <Text
          style={{
            color: colors.textPrimary,
            fontFamily: fonts.semiBold,
            fontSize: fontSize.body,
          }}
        >
          {clamped.toFixed(1)}
        </Text>
      ) : null}

      {reviewCount !== undefined ? (
        <Text
          style={{
            color: colors.textMuted,
            fontFamily: fonts.regular,
            fontSize: fontSize.small,
          }}
        >
          ({reviewCount} {reviewCount === 1 ? "opinión" : "opiniones"})
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
});
