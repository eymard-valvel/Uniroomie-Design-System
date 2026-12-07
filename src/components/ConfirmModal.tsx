import type { ReactNode } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Button } from "./Button";
import { Icon, type UniIconName } from "./Icon";

export interface ConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  onCancel?: () => void;
  title: string;
  description?: string;
  icon?: UniIconName;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  /** Styles the icon and confirm button as destructive. */
  destructive?: boolean;
  showCancel?: boolean;
  dismissable?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Standardized confirmation dialog with backdrop, icon and 1-2 actions. */
export function ConfirmModal({
  visible,
  onClose,
  onConfirm,
  onCancel,
  title,
  description,
  icon = "alert-circle-outline",
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  loading = false,
  destructive = false,
  showCancel = true,
  dismissable = true,
  children,
  style,
}: ConfirmModalProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts } = theme;

  const handleCancel = () => {
    if (loading) return;
    onCancel?.();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => dismissable && !loading && onClose()}
    >
      <Pressable
        style={[styles.backdrop, { backgroundColor: colors.overlay }]}
        onPress={() => dismissable && !loading && onClose()}
      >
        <Pressable
          onPress={() => undefined}
          style={[
            styles.card,
            {
              backgroundColor: colors.surfaceElevated,
              borderRadius: radius.xl,
              padding: spacing.xxl,
            },
            theme.shadows.modal,
            style,
          ]}
        >
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: destructive ? colors.surfaceMuted : colors.accentSoft,
                borderRadius: radius.circle,
              },
            ]}
          >
            <Icon
              name={icon}
              size={theme.iconSize.lg}
              color={destructive ? colors.error : colors.primary}
            />
          </View>

          <Text
            style={{
              color: colors.textPrimary,
              fontFamily: fonts.semiBold,
              fontSize: fontSize.title,
              textAlign: "center",
            }}
          >
            {title}
          </Text>

          {description ? (
            <Text
              style={{
                color: colors.textMuted,
                fontFamily: fonts.regular,
                fontSize: fontSize.bodyLarge,
                lineHeight: fontSize.bodyLarge * 1.4,
                textAlign: "center",
                marginTop: spacing.sm,
              }}
            >
              {description}
            </Text>
          ) : null}

          {children}

          <View style={[styles.actions, { marginTop: spacing.xxl, gap: spacing.md }]}>
            {showCancel ? (
              <Button
                label={cancelLabel}
                variant="outline"
                onPress={handleCancel}
                disabled={loading}
                style={styles.flexButton}
                containerStyle={styles.flexGrow}
              />
            ) : null}
            <Button
              label={confirmLabel}
              variant={destructive ? "destructive" : "primary"}
              onPress={onConfirm}
              loading={loading}
              style={styles.flexButton}
              containerStyle={styles.flexGrow}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    alignItems: "center",
  },
  iconCircle: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  actions: {
    flexDirection: "row",
    alignSelf: "stretch",
  },
  flexButton: {
    alignSelf: "stretch",
  },
  flexGrow: {
    flex: 1,
  },
});
