import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { useUniTheme } from "../theme/UniThemeProvider";

/** Every icon name accepted by `@expo/vector-icons` Ionicons. */
export type UniIconName = ComponentProps<typeof Ionicons>["name"];

export interface IconProps {
  name: UniIconName;
  size?: number;
  color?: string;
}

/**
 * Thin, theme-aware wrapper around Ionicons. Icons default to the active
 * theme's primary text color and medium size.
 */
export function Icon({ name, size, color }: IconProps) {
  const { theme } = useUniTheme();
  return (
    <Ionicons
      name={name}
      size={size ?? theme.iconSize.md}
      color={color ?? theme.colors.textPrimary}
    />
  );
}
