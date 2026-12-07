import { useRef, type ReactNode } from "react";
import {
  Animated,
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export interface AnimatedPressableProps
  extends Omit<PressableProps, "style" | "children"> {
  /** Style applied to the animated inner view. */
  style?: StyleProp<ViewStyle>;
  /** Style applied to the pressable hit target. */
  containerStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
  /** Scale reached while the element is pressed. Defaults to 0.97. */
  pressScale?: number;
}

/**
 * Cross-platform pressable with a subtle spring scale on press. Used as the
 * base interaction primitive for buttons, cards, chips, pins, etc.
 */
export function AnimatedPressable({
  style,
  containerStyle,
  children,
  pressScale = 0.97,
  onPressIn,
  onPressOut,
  disabled,
  ...rest
}: AnimatedPressableProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const handlePressIn = (event: GestureResponderEvent) => {
    animateTo(pressScale);
    onPressIn?.(event);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    animateTo(1);
    onPressOut?.(event);
  };

  return (
    <Pressable
      {...rest}
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={containerStyle}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
