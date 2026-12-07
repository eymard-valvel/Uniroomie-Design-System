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

export type ChipSize = "small" | "medium";

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: UniIconName;
  disabled?: boolean;
  size?: ChipSize;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Selectable pill used for services, rules, days, hours, distance, stars…
 * Supports single and multiple selection (the parent controls `selected`).
 */
export function Chip({
  label,
  selected = false,
  onPress,
  icon,
  disabled = false,
  size = "medium",
  style,
  accessibilityLabel,
}: ChipProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts, borderWidth } = theme;
  const compact = size === "small";

  const backgroundColor = selected ? colors.primary : colors.surface;
  const contentColor = selected ? colors.onPrimary : colors.textSecondary;

  return (
    <AnimatedPressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[
        styles.chip,
        {
          borderRadius: radius.pill,
          paddingVertical: compact ? 6 : spacing.sm,
          paddingHorizontal: compact ? spacing.md : spacing.lg,
          minHeight: compact ? 30 : 38,
          backgroundColor: disabled ? colors.disabledBg : backgroundColor,
          borderWidth: selected ? 0 : borderWidth.hairline,
          borderColor: colors.border,
          opacity: disabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      {icon ? (
        <Icon
          name={icon}
          size={compact ? theme.iconSize.xs : theme.iconSize.sm}
          color={disabled ? colors.disabledText : contentColor}
        />
      ) : null}
      <Text
        numberOfLines={1}
        style={{
          color: disabled ? colors.disabledText : contentColor,
          fontFamily: selected ? fonts.semiBold : fonts.medium,
          fontSize: compact ? fontSize.small : fontSize.body,
        }}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}

export interface FilterChipProps extends Omit<ChipProps, "label" | "icon"> {
  label?: string;
  icon?: UniIconName;
  /** Optional badge counter shown after the label. */
  count?: number;
}

/** "Filtros" chip preconfigured with an options icon and optional counter. */
export function FilterChip({
  label = "Filtros",
  icon = "options-outline",
  count,
  selected,
  onPress,
  disabled,
  size,
  style,
  accessibilityLabel,
}: FilterChipProps) {
  return (
    <Chip
      label={count ? `${label} (${count})` : label}
      icon={icon}
      selected={selected}
      onPress={onPress}
      disabled={disabled}
      size={size}
      style={style}
      accessibilityLabel={accessibilityLabel ?? label}
    />
  );
}

export interface ChipOption {
  label: string;
  value: string;
  icon?: UniIconName;
  disabled?: boolean;
}

export interface ChipGroupProps {
  options: ChipOption[];
  /** Controlled selected values. */
  values: string[];
  onChange?: (values: string[]) => void;
  /** Allows selecting several chips at once. Defaults to `true`. */
  multiple?: boolean;
  size?: ChipSize;
  gap?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Convenience multi/single-select group. The selection is controlled through
 * `values`; `onChange` receives the next array of values.
 */
export function ChipGroup({
  options,
  values,
  onChange,
  multiple = true,
  size,
  gap,
  style,
}: ChipGroupProps) {
  const { theme } = useUniTheme();

  const toggle = (value: string) => {
    const isSelected = values.includes(value);
    if (multiple) {
      onChange?.(
        isSelected ? values.filter((item) => item !== value) : [...values, value],
      );
    } else {
      onChange?.(isSelected ? [] : [value]);
    }
  };

  return (
    <View style={[styles.group, { gap: gap ?? theme.spacing.sm }, style]}>
      {options.map((option) => (
        <Chip
          key={option.value}
          label={option.label}
          icon={option.icon}
          disabled={option.disabled}
          selected={values.includes(option.value)}
          onPress={() => toggle(option.value)}
          size={size}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  group: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
});
