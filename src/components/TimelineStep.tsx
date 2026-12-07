import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useUniTheme } from "../theme/UniThemeProvider";
import { Icon, type UniIconName } from "./Icon";

export type TimelineStepStatus = "completed" | "active" | "pending" | "error";

export interface TimelineStepProps {
  title: string;
  description?: string;
  time?: string;
  status?: TimelineStepStatus;
  isLast?: boolean;
  icon?: UniIconName;
  style?: StyleProp<ViewStyle>;
}

/** Vertical step used for contract / appointment timelines. */
export function TimelineStep({
  title,
  description,
  time,
  status = "pending",
  isLast = false,
  icon,
  style,
}: TimelineStepProps) {
  const { theme } = useUniTheme();
  const { colors, spacing, fontSize, fonts } = theme;

  const circleColor =
    status === "completed" || status === "active"
      ? colors.primary
      : status === "error"
        ? colors.error
        : colors.surface;

  const onCircleColor =
    status === "pending" ? colors.textMuted : status === "error" ? colors.onError : colors.onPrimary;

  const lineColor = status === "completed" ? colors.primary : colors.border;

  const resolvedIcon: UniIconName | undefined =
    icon ??
    (status === "completed"
      ? "checkmark"
      : status === "error"
        ? "alert"
        : undefined);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.rail}>
        <View
          style={[
            styles.circle,
            {
              backgroundColor: circleColor,
              borderWidth: status === "pending" ? theme.borderWidth.thin : 0,
              borderColor: colors.borderStrong,
            },
          ]}
        >
          {resolvedIcon ? (
            <Icon name={resolvedIcon} size={theme.iconSize.xs} color={onCircleColor} />
          ) : status === "active" ? (
            <View style={[styles.dot, { backgroundColor: colors.onPrimary }]} />
          ) : null}
        </View>
        {!isLast ? (
          <View style={[styles.line, { backgroundColor: lineColor }]} />
        ) : null}
      </View>

      <View style={[styles.body, { paddingBottom: isLast ? 0 : spacing.xl }]}>
        <View style={styles.titleRow}>
          <Text
            style={{
              flex: 1,
              color:
                status === "pending" ? colors.textSecondary : colors.textPrimary,
              fontFamily: fonts.semiBold,
              fontSize: fontSize.bodyLarge,
            }}
          >
            {title}
          </Text>
          {time ? (
            <Text
              style={{
                color: colors.textMuted,
                fontFamily: fonts.regular,
                fontSize: fontSize.small,
              }}
            >
              {time}
            </Text>
          ) : null}
        </View>
        {description ? (
          <Text
            style={{
              color: colors.textMuted,
              fontFamily: fonts.regular,
              fontSize: fontSize.body,
              lineHeight: fontSize.body * 1.4,
              marginTop: 2,
            }}
          >
            {description}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  rail: {
    width: 24,
    alignItems: "center",
    alignSelf: "stretch",
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  body: {
    flex: 1,
    paddingTop: 2,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
