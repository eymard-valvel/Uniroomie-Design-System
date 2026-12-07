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
import { Icon } from "./Icon";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  error?: string;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}

export function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  label,
  description,
  disabled = false,
  error,
  style,
  labelStyle,
  accessibilityLabel,
}: CheckboxProps) {
  const { theme } = useUniTheme();
  const { colors, radius, fontSize, fonts, borderWidth } = theme;
  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState(defaultChecked);
  const isChecked = isControlled ? Boolean(checked) : internal;
  const hasError = Boolean(error);

  const handlePress = () => {
    if (disabled) return;
    const next = !isChecked;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  return (
    <View style={style}>
      <Pressable
        onPress={handlePress}
        disabled={disabled}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isChecked, disabled }}
        accessibilityLabel={accessibilityLabel ?? label}
        style={styles.row}
      >
        <View
          style={[
            styles.box,
            {
              borderRadius: radius.sm,
              borderWidth: isChecked ? 0 : borderWidth.thin,
              borderColor: hasError ? colors.error : colors.borderStrong,
              backgroundColor: disabled
                ? colors.disabledBg
                : isChecked
                  ? colors.primary
                  : colors.surface,
            },
          ]}
        >
          {isChecked ? <Icon name="checkmark" size={16} color={colors.onPrimary} /> : null}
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
      {error ? (
        <Text
          accessibilityRole="alert"
          style={[styles.error, { color: colors.error, fontFamily: fonts.regular, fontSize: fontSize.caption }]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  box: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    includeFontPadding: false,
  },
  error: {
    marginTop: 4,
    marginLeft: 32,
  },
});
