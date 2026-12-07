import { useState } from "react";
import {
  StyleSheet,
  Switch,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";

export interface ToggleProps {
  /** Preferred controlled prop. */
  value?: boolean;
  /** Alias for `value` (kept for compatibility with the web component). */
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (value: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}

/**
 * Theme-aware switch. Renders the native `Switch` plus an optional label
 * and description aligned to the UniRoomie tokens.
 */
export function Toggle({
  value,
  checked,
  defaultChecked = false,
  onChange,
  label,
  description,
  disabled = false,
  style,
  labelStyle,
  accessibilityLabel,
}: ToggleProps) {
  const { theme } = useUniTheme();
  const { colors, fontSize, fonts } = theme;
  const controlledValue = value ?? checked;
  const isControlled = controlledValue !== undefined;
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = isControlled ? Boolean(controlledValue) : internal;

  const handleChange = (next: boolean) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  return (
    <View style={[styles.row, style]}>
      {(label || description) && (
        <View style={styles.textBlock}>
          {label ? (
            <Text
              style={[
                styles.label,
                {
                  color: disabled ? colors.disabledText : colors.textPrimary,
                  fontFamily: fonts.medium,
                  fontSize: fontSize.bodyLarge,
                },
                labelStyle,
              ]}
            >
              {label}
            </Text>
          ) : null}
          {description ? (
            <Text
              style={{
                color: colors.textMuted,
                fontFamily: fonts.regular,
                fontSize: fontSize.small,
                marginTop: 2,
              }}
            >
              {description}
            </Text>
          ) : null}
        </View>
      )}
      <Switch
        value={isOn}
        onValueChange={handleChange}
        disabled={disabled}
        accessibilityRole="switch"
        accessibilityState={{ checked: isOn, disabled }}
        accessibilityLabel={accessibilityLabel ?? label}
        trackColor={{ false: colors.borderStrong, true: colors.primary }}
        thumbColor={isOn ? colors.onPrimary : colors.surface}
        ios_backgroundColor={colors.borderStrong}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    includeFontPadding: false,
  },
});
