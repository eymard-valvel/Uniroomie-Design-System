import { useEffect, useRef, type ReactNode } from "react";
import {
  ActivityIndicator,
  Animated,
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

export interface BottomSheetModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: ReactNode;
  /** Bottom action area (usually buttons). */
  actions?: ReactNode;
  dismissable?: boolean;
  showCloseButton?: boolean;
  scrollable?: boolean;
  /** Shows an inline spinner and blocks dismiss/actions. */
  loading?: boolean;
  /** Extra bottom padding for the device safe area. */
  safeAreaBottom?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Standardized bottom sheet with backdrop, drag handle, optional title and
 * action area. Animated slide-up on open.
 */
export function BottomSheetModal({
  visible,
  onClose,
  title,
  description,
  children,
  actions,
  dismissable = true,
  showCloseButton = true,
  scrollable = true,
  loading = false,
  safeAreaBottom = 0,
  style,
}: BottomSheetModalProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts } = theme;
  const translateY = useRef(new Animated.Value(600)).current;

  useEffect(() => {
    if (visible) {
      translateY.setValue(600);
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        speed: 16,
        bounciness: 0,
      }).start();
    }
  }, [visible, translateY]);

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
        <Pressable onPress={() => undefined} style={styles.sheetPressable}>
          <Animated.View
            style={[
              styles.sheet,
              {
                backgroundColor: colors.surfaceElevated,
                borderTopLeftRadius: radius.xxl,
                borderTopRightRadius: radius.xxl,
                paddingBottom: Math.max(safeAreaBottom, spacing.xxl),
                transform: [{ translateY }],
              },
              theme.shadows.modal,
              style,
            ]}
          >
            <View style={[styles.handle, { backgroundColor: colors.border }]} />

            {(title || showCloseButton) && (
              <View style={[styles.header, { paddingHorizontal: spacing.xl }]}>
                <View style={styles.headerText}>
                  {title ? (
                    <Text
                      style={{
                        color: colors.textPrimary,
                        fontFamily: fonts.semiBold,
                        fontSize: fontSize.subtitle,
                      }}
                    >
                      {title}
                    </Text>
                  ) : null}
                  {description ? (
                    <Text
                      style={{
                        color: colors.textMuted,
                        fontFamily: fonts.regular,
                        fontSize: fontSize.body,
                        marginTop: 2,
                      }}
                    >
                      {description}
                    </Text>
                  ) : null}
                </View>
                {showCloseButton ? (
                  <Pressable
                    onPress={loading ? undefined : onClose}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel="Cerrar"
                  >
                    <Icon name="close" size={theme.iconSize.md} color={colors.textSecondary} />
                  </Pressable>
                ) : null}
              </View>
            )}

            {scrollable ? (
              <ScrollView
                style={{ maxHeight: 480 }}
                contentContainerStyle={{ paddingHorizontal: spacing.xl }}
              >
                {children}
              </ScrollView>
            ) : (
              <View style={{ maxHeight: 480, paddingHorizontal: spacing.xl }}>
                {children}
              </View>
            )}

            {actions ? (
              <View style={{ paddingHorizontal: spacing.xl, paddingTop: spacing.lg }}>
                {actions}
              </View>
            ) : null}

            {loading ? (
              <View style={[styles.loading, { paddingVertical: spacing.lg }]}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            ) : null}
          </Animated.View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheetPressable: {
    width: "100%",
  },
  sheet: {
    width: "100%",
    paddingTop: 8,
    maxHeight: "88%",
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
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
    paddingBottom: 12,
  },
  headerText: {
    flex: 1,
  },
  loading: {
    alignItems: "center",
    justifyContent: "center",
  },
});
