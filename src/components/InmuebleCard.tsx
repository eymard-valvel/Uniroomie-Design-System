import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { AnimatedPressable } from "./AnimatedPressable";
import { Badge, type BadgeVariant } from "./Badge";
import { Icon } from "./Icon";

export interface InmuebleCardProps {
  image?: ImageSourcePropType;
  imageUri?: string;
  title: string;
  location?: string;
  price: number;
  currencySymbol?: string;
  statusLabel?: string;
  statusVariant?: BadgeVariant;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onPress?: () => void;
  bedrooms?: number;
  bathrooms?: number;
  /** Area in m². */
  area?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** Formats a numeric price as `$ X,XXX.XX`. */
export function formatPrice(value: number, symbol = "$"): string {
  const safe = Number.isFinite(value) ? value : 0;
  const [integer, decimals] = safe.toFixed(2).split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${symbol} ${grouped}.${decimals}`;
}

export function InmuebleCard({
  image,
  imageUri,
  title,
  location,
  price,
  currencySymbol = "$",
  statusLabel,
  statusVariant = "secondary",
  isFavorite = false,
  onToggleFavorite,
  onPress,
  bedrooms,
  bathrooms,
  area,
  style,
  accessibilityLabel,
}: InmuebleCardProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts } = theme;
  const source = image ?? (imageUri ? { uri: imageUri } : undefined);

  return (
    <AnimatedPressable
      onPress={onPress}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={accessibilityLabel ?? title}
      style={[
        styles.card,
        {
          borderRadius: radius.xl,
          backgroundColor: colors.surface,
          padding: spacing.md,
        },
        theme.shadows.card,
        style,
      ]}
    >
      <View style={[styles.imageWrap, { borderRadius: radius.lg, backgroundColor: colors.surfaceMuted }]}>
        {source ? (
          <Image source={source} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Icon name="home-outline" size={36} color={colors.textMuted} />
          </View>
        )}

        {statusLabel ? (
          <View style={styles.status}>
            <Badge label={statusLabel} variant={statusVariant} size="small" />
          </View>
        ) : null}

        {onToggleFavorite ? (
          <Pressable
            onPress={onToggleFavorite}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            accessibilityState={{ selected: isFavorite }}
            style={[styles.favorite, { backgroundColor: colors.surface }]}
          >
            <Icon
              name={isFavorite ? "heart" : "heart-outline"}
              size={theme.iconSize.md}
              color={isFavorite ? colors.primary : colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.body}>
        <Text
          numberOfLines={1}
          style={{
            color: colors.textPrimary,
            fontFamily: fonts.semiBold,
            fontSize: fontSize.subtitle,
          }}
        >
          {title}
        </Text>

        {location ? (
          <View style={styles.locationRow}>
            <Icon name="location-outline" size={theme.iconSize.xs} color={colors.textMuted} />
            <Text
              numberOfLines={1}
              style={{
                flex: 1,
                color: colors.textMuted,
                fontFamily: fonts.regular,
                fontSize: fontSize.body,
              }}
            >
              {location}
            </Text>
          </View>
        ) : null}

        <View style={styles.footer}>
          <Text
            style={{
              flex: 1,
              color: colors.primary,
              fontFamily: fonts.semiBold,
              fontSize: fontSize.subtitle,
            }}
          >
            {formatPrice(price, currencySymbol)}
          </Text>

          <View style={styles.metaRow}>
            {bedrooms !== undefined ? (
              <View style={styles.meta}>
                <Icon name="bed-outline" size={theme.iconSize.xs} color={colors.textSecondary} />
                <Text style={[styles.metaText, { color: colors.textSecondary, fontFamily: fonts.medium, fontSize: fontSize.small }]}>
                  {bedrooms}
                </Text>
              </View>
            ) : null}
            {bathrooms !== undefined ? (
              <View style={styles.meta}>
                <Icon name="water-outline" size={theme.iconSize.xs} color={colors.textSecondary} />
                <Text style={[styles.metaText, { color: colors.textSecondary, fontFamily: fonts.medium, fontSize: fontSize.small }]}>
                  {bathrooms}
                </Text>
              </View>
            ) : null}
            {area !== undefined ? (
              <View style={styles.meta}>
                <Icon name="resize-outline" size={theme.iconSize.xs} color={colors.textSecondary} />
                <Text style={[styles.metaText, { color: colors.textSecondary, fontFamily: fonts.medium, fontSize: fontSize.small }]}>
                  {area} m²
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
  },
  imageWrap: {
    height: 180,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  status: {
    position: "absolute",
    top: 10,
    left: 10,
  },
  favorite: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    paddingTop: 12,
    gap: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaText: {
    includeFontPadding: false,
  },
});
