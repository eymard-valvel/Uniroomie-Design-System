import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";

export interface RadioButtonProps {
  checked?: boolean;
  defaultChecked?: boolean;
  /** Value reported through `onChange`. */
  value?: string;
  onChange?: (value: string) => void;
  onPress?: () => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}

export function RadioButton({
  checked,
  defaultChecked = false,
  value = "",
  onChange,
  onPress,
  label,
  description,
  disabled = false,
  style,
  labelStyle,
  accessibilityLabel,
}: RadioButtonProps) {
  const { theme } = useUniTheme();
  const { colors, fontSize, fonts, borderWidth } = theme;
  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState(defaultChecked);
  const isChecked = isControlled ? Boolean(checked) : internal;

  const handlePress = () => {
    if (disabled) return;
    if (!isControlled) setInternal(true);
    onPress?.();
    onChange?.(value);
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ checked: isChecked, disabled }}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[styles.row, style]}
    >
      <View
        style={[
          styles.outer,
          {
            borderWidth: isChecked ? borderWidth.thick : borderWidth.thin,
            borderColor: disabled
              ? colors.disabledBg
              : isChecked
                ? colors.primary
                : colors.borderStrong,
          },
        ]}
      >
        {isChecked ? (
          <View
            style={[
              styles.inner,
              { backgroundColor: disabled ? colors.disabledText : colors.primary },
            ]}
          />
        ) : null}
      </View>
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  outer: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  inner: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    includeFontPadding: false,
  },
});
