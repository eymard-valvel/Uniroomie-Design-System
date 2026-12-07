import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";

export interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
  /** When false, renders no dark backdrop (just the spinner card). */
  dimBackdrop?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Full-screen loading overlay used for initial loads / blocking actions. */
export function LoadingOverlay({
  visible,
  message = "Cargando...",
  dimBackdrop = true,
  style,
}: LoadingOverlayProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, radius, fontSize, fonts } = theme;

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View
        style={[
          styles.backdrop,
          { backgroundColor: dimBackdrop ? colors.overlay : "transparent" },
        ]}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surfaceElevated,
              borderRadius: radius.lg,
              paddingVertical: spacing.xl,
              paddingHorizontal: spacing.xxl,
            },
            theme.shadows.modal,
            style,
          ]}
        >
          <ActivityIndicator size="large" color={colors.primary} />
          {message ? (
            <Text
              style={{
                color: colors.textSecondary,
                fontFamily: fonts.medium,
                fontSize: fontSize.body,
                marginTop: spacing.md,
                textAlign: "center",
              }}
            >
              {message}
            </Text>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    minWidth: 160,
    alignItems: "center",
  },
});
