import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Badge } from "./Badge";
import { Icon, type UniIconName } from "./Icon";

export interface BottomNavTab {
  key: string;
  label: string;
  icon: UniIconName;
  activeIcon?: UniIconName;
  /** Numeric badge (e.g. notifications count). */
  badgeCount?: number;
  /** Shows a small dot instead of a count. */
  badgeDot?: boolean;
}

export interface TabButtonProps {
  tab: BottomNavTab;
  active?: boolean;
  onPress?: () => void;
}

export function TabButton({ tab, active = false, onPress }: TabButtonProps) {
  const { theme } = useUniTheme();
  const { colors, fontSize, fonts } = theme;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={tab.label}
      style={styles.tab}
    >
      <View
        style={[
          styles.indicator,
          { backgroundColor: active ? colors.primary : "transparent" },
        ]}
      />
      <View style={styles.iconWrap}>
        <Icon
          name={active ? tab.activeIcon ?? tab.icon : tab.icon}
          size={theme.iconSize.md}
          color={active ? colors.primary : colors.textMuted}
        />
        {tab.badgeDot || tab.badgeCount !== undefined ? (
          <View style={styles.badge}>
            <Badge
              count={tab.badgeDot ? undefined : tab.badgeCount}
              dot={tab.badgeDot}
              variant="primary"
              size="small"
            />
          </View>
        ) : null}
      </View>
      <Text
        numberOfLines={1}
        style={{
          color: active ? colors.primary : colors.textMuted,
          fontFamily: active ? fonts.semiBold : fonts.medium,
          fontSize: fontSize.caption,
        }}
      >
        {tab.label}
      </Text>
    </Pressable>
  );
}

export interface BottomNavBarProps {
  tabs: BottomNavTab[];
  activeTab: string;
  onChange?: (key: string) => void;
  /** Extra bottom padding for the device safe area. */
  safeAreaBottom?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * 4-tab bottom navigation (Inicio, Mapa, Notificaciones, Perfil) with the
 * active indicator in `#FC5D1F`.
 */
export function BottomNavBar({
  tabs,
  activeTab,
  onChange,
  safeAreaBottom = 0,
  style,
}: BottomNavBarProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, borderWidth } = theme;

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        {
          backgroundColor: colors.surface,
          borderTopWidth: borderWidth.hairline,
          borderTopColor: colors.border,
          paddingBottom: Math.max(safeAreaBottom, spacing.sm),
          paddingTop: spacing.xs,
        },
        style,
      ]}
    >
      {tabs.map((tab) => (
        <TabButton
          key={tab.key}
          tab={tab}
          active={tab.key === activeTab}
          onPress={() => onChange?.(tab.key)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "stretch",
    width: "100%",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    gap: 3,
  },
  indicator: {
    position: "absolute",
    top: 0,
    height: 3,
    width: 28,
    borderRadius: 2,
  },
  iconWrap: {
    width: 28,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
  },
});
