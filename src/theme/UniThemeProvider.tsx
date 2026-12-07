import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getTheme, lightTheme, type ThemeMode, type UniTheme } from "../tokens";

export interface UniThemeContextValue {
  /** Active theme mode. */
  mode: ThemeMode;
  /** Resolved tokens for the active mode. */
  theme: UniTheme;
  /** Convenience flag equal to `mode === "dark"`. */
  isDark: boolean;
  /** Sets an explicit mode (controlled or uncontrolled). */
  setMode: (mode: ThemeMode) => void;
  /** Flips between light and dark. */
  toggleMode: () => void;
}

export interface UniThemeProviderProps {
  children: ReactNode;
  /** Controlled mode. When provided the provider is fully controlled. */
  mode?: ThemeMode;
  /** Initial mode when uncontrolled. Defaults to `"light"`. */
  defaultMode?: ThemeMode;
  /** Called whenever the mode changes (both controlled and uncontrolled). */
  onModeChange?: (mode: ThemeMode) => void;
}

const fallbackContext: UniThemeContextValue = {
  mode: "light",
  theme: lightTheme,
  isDark: false,
  setMode: () => undefined,
  toggleMode: () => undefined,
};

const UniThemeContext = createContext<UniThemeContextValue>(fallbackContext);

export function UniThemeProvider({
  children,
  mode,
  defaultMode = "light",
  onModeChange,
}: UniThemeProviderProps) {
  const isControlled = mode !== undefined;
  const [internalMode, setInternalMode] = useState<ThemeMode>(defaultMode);
  const activeMode = isControlled ? mode : internalMode;

  const setMode = useCallback(
    (next: ThemeMode) => {
      if (!isControlled) {
        setInternalMode(next);
      }
      onModeChange?.(next);
    },
    [isControlled, onModeChange],
  );

  const toggleMode = useCallback(() => {
    setMode(activeMode === "dark" ? "light" : "dark");
  }, [activeMode, setMode]);

  const value = useMemo<UniThemeContextValue>(() => {
    const theme = getTheme(activeMode);
    return {
      mode: activeMode,
      theme,
      isDark: activeMode === "dark",
      setMode,
      toggleMode,
    };
  }, [activeMode, setMode, toggleMode]);

  return <UniThemeContext.Provider value={value}>{children}</UniThemeContext.Provider>;
}

/**
 * Reads the active UniRoomie theme. Safe to call without a provider: it
 * gracefully falls back to the light theme instead of throwing.
 */
export function useUniTheme(): UniThemeContextValue {
  return useContext(UniThemeContext);
}

/** Convenience hook for components that only need token values. */
export function useUniTokens(): UniTheme {
  return useContext(UniThemeContext).theme;
}
