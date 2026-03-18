import { StyleSheet, Text } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';

export function FloatingHeart({ delay = 0, x = 0, size = 24 }: { delay?: number; x?: number; size?: number }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 2200,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.15, 0.85, 1], [0, 1, 1, 0]),
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [0, -210]) },
      { translateX: x + Math.sin(progress.value * 8 + delay) * 16 },
      { scale: interpolate(progress.value, [0, 0.2, 1], [0.4, 1, 1.1]) },
    ],
  }));

  return (
    <Animated.View style={[styles.heart, animatedStyle]}>
      <Text style={{ fontSize: size }}>❤️</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  heart: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
});
