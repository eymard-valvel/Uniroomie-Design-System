import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Icon, type UniIconName } from "./Icon";

export type InputVariant =
  | "text"
  | "email"
  | "password"
  | "search"
  | "currency"
  | "multiline";

export interface InputProps extends Omit<TextInputProps, "style"> {
  label?: string;
  error?: string;
  helperText?: string;
  /** Renders a success focus ring/icon when there is no error. */
  success?: boolean;
  variant?: InputVariant;
  /** Left icon override. Search already defaults to a magnifier. */
  leftIcon?: UniIconName;
  /** Right icon (currency shows `$`; password shows the eye toggle). */
  rightIcon?: UniIconName;
  onRightIconPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  /** Controls the label / field gap. */
  fieldStyle?: StyleProp<ViewStyle>;
}

export function Input({
  label,
  error,
  helperText,
  success = false,
  variant = "text",
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  inputStyle,
  fieldStyle,
  editable = true,
  placeholderTextColor,
  ...rest
}: InputProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, iconSize, fonts, borderWidth } = theme;
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const hasError = Boolean(error);
  const isLocked = editable === false;

  const borderColor = hasError
    ? colors.error
    : focused
      ? colors.borderFocus
      : success
        ? colors.success
        : colors.border;

  const resolvedLeftIcon =
    leftIcon ?? (variant === "search" ? ("search" as UniIconName) : undefined);

  const isPassword = variant === "password";
  const effectiveSecure = isPassword ? !showPassword : rest.secureTextEntry;
  const resolvedRightIcon =
    rightIcon ??
    (isPassword ? (showPassword ? "eye-off-outline" : "eye-outline") : undefined);

  const autoProps: TextInputProps = {};
  if (variant === "email") {
    autoProps.keyboardType = "email-address";
    autoProps.autoCapitalize = "none";
    autoProps.autoCorrect = false;
    autoProps.textContentType = "emailAddress";
  } else if (variant === "password") {
    autoProps.autoCapitalize = "none";
    autoProps.autoCorrect = false;
    autoProps.textContentType = "password";
  } else if (variant === "search") {
    autoProps.autoCapitalize = "none";
    autoProps.returnKeyType = "search";
  } else if (variant === "currency") {
    autoProps.keyboardType = "decimal-pad";
  } else if (variant === "multiline") {
    autoProps.multiline = true;
    autoProps.textAlignVertical = "top";
  }

  const message = error ?? helperText;
  const messageColor = hasError ? colors.error : colors.textMuted;

  const handleRightPress =
    isPassword
      ? () => setShowPassword((prev) => !prev)
      : onRightIconPress;

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text
          style={[
            styles.label,
            { color: colors.textPrimary, fontFamily: fonts.medium, fontSize: fontSize.body },
          ]}
        >
          {label}
        </Text>
      ) : null}

      <View
        style={[
          styles.field,
          {
            minHeight: variant === "multiline" ? 104 : theme.controlHeight.medium,
            borderRadius: radius.md,
            borderWidth: borderWidth.hairline,
            borderColor,
            backgroundColor: isLocked ? colors.disabledBg : colors.surface,
            paddingHorizontal: spacing.md,
          },
          fieldStyle,
        ]}
      >
        {resolvedLeftIcon ? (
          <Icon name={resolvedLeftIcon} size={iconSize.sm} color={colors.textMuted} />
        ) : null}

        {variant === "currency" ? (
          <Text
            style={{
              color: colors.textSecondary,
              fontFamily: fonts.semiBold,
              fontSize: fontSize.bodyLarge,
              marginRight: spacing.xs,
            }}
          >
            $
          </Text>
        ) : null}

        <TextInput
          {...autoProps}
          {...rest}
          editable={editable}
          secureTextEntry={effectiveSecure}
          onFocus={(event) => {
            setFocused(true);
            rest.onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            rest.onBlur?.(event);
          }}
          placeholderTextColor={placeholderTextColor ?? colors.textMuted}
          style={[
            styles.input,
            {
              color: isLocked ? colors.disabledText : colors.textPrimary,
              fontFamily: fonts.regular,
              fontSize: fontSize.bodyLarge,
              minHeight: variant === "multiline" ? 96 : undefined,
            },
            inputStyle,
          ]}
        />

        {resolvedRightIcon ? (
          <Pressable
            onPress={handleRightPress}
            disabled={!handleRightPress}
            hitSlop={8}
            accessibilityRole={isPassword ? "button" : undefined}
            accessibilityLabel={isPassword ? (showPassword ? "Ocultar contraseña" : "Mostrar contraseña") : undefined}
          >
            <Icon
              name={resolvedRightIcon}
              size={iconSize.md}
              color={hasError ? colors.error : colors.textMuted}
            />
          </Pressable>
        ) : null}
      </View>

      {message ? (
        <Text
          accessibilityRole={hasError ? "alert" : undefined}
          style={[
            styles.message,
            { color: messageColor, fontFamily: fonts.regular, fontSize: fontSize.caption },
          ]}
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    marginBottom: 6,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    includeFontPadding: false,
  },
  message: {
    marginTop: 4,
  },
});
