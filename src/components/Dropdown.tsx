import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Icon } from "./Icon";

export interface DropdownOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

export interface DropdownProps {
  label?: string;
  options: DropdownOption[];
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, option: DropdownOption | undefined) => void;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  modalTitle?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function Dropdown({
  label,
  options,
  placeholder = "Seleccionar opción",
  value,
  defaultValue = "",
  onChange,
  disabled = false,
  error,
  helperText,
  modalTitle,
  style,
  accessibilityLabel,
}: DropdownProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts, borderWidth } = theme;
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const selectedValue = isControlled ? value : internal;
  const selected = options.find((option) => option.value === selectedValue);
  const hasError = Boolean(error);

  const close = () => setOpen(false);

  const select = (option: DropdownOption) => {
    if (option.disabled) return;
    if (!isControlled) setInternal(option.value);
    onChange?.(option.value, option);
    close();
  };

  return (
    <View style={style}>
      {label ? (
        <Text
          style={{
            color: colors.textPrimary,
            fontFamily: fonts.medium,
            fontSize: fontSize.body,
            marginBottom: 6,
          }}
        >
          {label}
        </Text>
      ) : null}

      <Pressable
        onPress={() => !disabled && setOpen(true)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
        accessibilityState={{ disabled, expanded: open }}
        style={[
          styles.field,
          {
            minHeight: theme.controlHeight.medium,
            borderRadius: radius.md,
            borderWidth: borderWidth.hairline,
            borderColor: hasError ? colors.error : colors.border,
            backgroundColor: disabled ? colors.disabledBg : colors.surface,
            paddingHorizontal: spacing.md,
          },
        ]}
      >
        <Text
          numberOfLines={1}
          style={{
            flex: 1,
            color: selected
              ? disabled
                ? colors.disabledText
                : colors.textPrimary
              : colors.textMuted,
            fontFamily: fonts.regular,
            fontSize: fontSize.bodyLarge,
          }}
        >
          {selected ? selected.label : placeholder}
        </Text>
        <Icon name="chevron-down" size={theme.iconSize.sm} color={colors.textMuted} />
      </Pressable>

      {error ? (
        <Text style={{ color: colors.error, fontFamily: fonts.regular, fontSize: fontSize.caption, marginTop: 4 }}>
          {error}
        </Text>
      ) : helperText ? (
        <Text style={{ color: colors.textMuted, fontFamily: fonts.regular, fontSize: fontSize.caption, marginTop: 4 }}>
          {helperText}
        </Text>
      ) : null}

      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <Pressable style={[styles.backdrop, { backgroundColor: colors.overlay }]} onPress={close}>
          <Pressable
            onPress={() => undefined}
            style={[
              styles.sheet,
              {
                backgroundColor: colors.surfaceElevated,
                borderTopLeftRadius: radius.xxl,
                borderTopRightRadius: radius.xxl,
                paddingBottom: spacing.xxl,
                ...theme.shadows.modal,
              },
            ]}
          >
            <View style={[styles.handle, { backgroundColor: colors.border }]} />
            <View style={[styles.header, { paddingHorizontal: spacing.xl }]}>
              <Text
                style={{
                  flex: 1,
                  color: colors.textPrimary,
                  fontFamily: fonts.semiBold,
                  fontSize: fontSize.subtitle,
                }}
              >
                {modalTitle ?? label ?? "Seleccionar"}
              </Text>
              <Pressable onPress={close} hitSlop={8} accessibilityRole="button" accessibilityLabel="Cerrar">
                <Icon name="close" size={theme.iconSize.md} color={colors.textSecondary} />
              </Pressable>
            </View>

            <ScrollView style={{ maxHeight: 360 }} contentContainerStyle={{ paddingHorizontal: spacing.md }}>
              {options.map((option) => {
                const isSelected = option.value === selectedValue;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => select(option)}
                    disabled={option.disabled}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected, disabled: option.disabled }}
                    style={[
                      styles.option,
                      {
                        borderRadius: radius.md,
                        backgroundColor: isSelected ? colors.accentSoft : "transparent",
                        opacity: option.disabled ? 0.5 : 1,
                      },
                    ]}
                  >
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          color: isSelected ? colors.onAccentSoft : colors.textPrimary,
                          fontFamily: isSelected ? fonts.semiBold : fonts.regular,
                          fontSize: fontSize.bodyLarge,
                        }}
                      >
                        {option.label}
                      </Text>
                      {option.description ? (
                        <Text
                          style={{
                            color: isSelected ? colors.onAccentSoft : colors.textMuted,
                            fontFamily: fonts.regular,
                            fontSize: fontSize.small,
                            marginTop: 2,
                          }}
                        >
                          {option.description}
                        </Text>
                      ) : null}
                    </View>
                    {isSelected ? (
                      <Icon name="checkmark-circle" size={theme.iconSize.md} color={colors.primary} />
                    ) : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    width: "100%",
    paddingTop: 8,
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingBottom: 12,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 2,
  },
});
