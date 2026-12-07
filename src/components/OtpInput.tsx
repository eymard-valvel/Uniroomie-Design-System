import { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type NativeSyntheticEvent,
  type StyleProp,
  type TextInputKeyPressEventData,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";

export interface OtpInputProps {
  /** Number of cells. Defaults to 6. */
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fired once when every cell is filled. */
  onComplete?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  /** Hides digits (e.g. security code). */
  secure?: boolean;
  cellSize?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  error,
  disabled = false,
  autoFocus = false,
  secure = false,
  cellSize = 52,
  style,
  accessibilityLabel = "Código de verificación",
}: OtpInputProps) {
  const { theme } = useUniTheme();
  const { colors, radius, fontSize, fonts, borderWidth } = theme;
  const [internal, setInternal] = useState(defaultValue);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputs = useRef<Array<TextInput | null>>([]);
  const completedRef = useRef<string | null>(null);

  const current = (value ?? internal).slice(0, length);
  const chars = Array.from({ length }, (_, index) => current[index] ?? "");
  const hasError = Boolean(error);

  const commit = (nextChars: string[]) => {
    const next = nextChars.join("").slice(0, length);
    if (value === undefined) {
      setInternal(next);
    }
    onChange?.(next);
    if (next.length === length && next !== completedRef.current) {
      completedRef.current = next;
      onComplete?.(next);
    }
    if (next.length < length) {
      completedRef.current = null;
    }
  };

  const handleChange = (index: number, text: string) => {
    if (disabled) return;
    const digits = text.replace(/\D/g, "");
    const nextChars = [...chars];

    if (digits.length === 0) {
      nextChars[index] = "";
      commit(nextChars);
      return;
    }

    for (let offset = 0; offset < digits.length && index + offset < length; offset += 1) {
      nextChars[index + offset] = digits[offset];
    }
    commit(nextChars);

    const nextIndex = Math.min(index + digits.length, length - 1);
    inputs.current[nextIndex]?.focus();
  };

  const handleKeyPress = (
    index: number,
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
  ) => {
    if (event.nativeEvent.key === "Backspace" && chars[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={style}>
      <View style={styles.row} accessibilityLabel={accessibilityLabel}>
        {chars.map((char, index) => {
          const active = focusedIndex === index;
          const filled = char.length > 0;
          return (
            <TextInput
              key={index}
              ref={(node) => {
                inputs.current[index] = node;
              }}
              value={char}
              onChangeText={(text) => handleChange(index, text)}
              onKeyPress={(event) => handleKeyPress(index, event)}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => setFocusedIndex((prev) => (prev === index ? null : prev))}
              editable={!disabled}
              autoFocus={autoFocus && index === 0}
              secureTextEntry={secure}
              keyboardType="number-pad"
              maxLength={length}
              selectTextOnFocus
              textContentType="oneTimeCode"
              accessibilityLabel={`Dígito ${index + 1}`}
              style={[
                styles.cell,
                {
                  width: cellSize,
                  height: cellSize,
                  borderRadius: radius.md,
                  borderWidth: active || filled ? borderWidth.thick : borderWidth.hairline,
                  borderColor: hasError
                    ? colors.error
                    : active || filled
                      ? colors.primary
                      : colors.border,
                  backgroundColor: disabled ? colors.disabledBg : colors.surface,
                  color: disabled ? colors.disabledText : colors.textPrimary,
                  fontFamily: fonts.semiBold,
                  fontSize: fontSize.subtitle,
                },
              ]}
            />
          );
        })}
      </View>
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
    gap: 8,
    justifyContent: "space-between",
  },
  cell: {
    textAlign: "center",
    paddingVertical: 0,
    includeFontPadding: false,
  },
  error: {
    marginTop: 6,
  },
});
