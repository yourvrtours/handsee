import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';

import { HandSee } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

export function AmbientBackground() {
  const theme = useHandSeeTheme();
  const drift = useSharedValue(0);

  useEffect(() => {
    drift.value = withRepeat(
      withSequence(withTiming(1, { duration: 4000 }), withTiming(0, { duration: 4000 })),
      -1,
      true
    );
    return () => {
      cancelAnimation(drift);
    };
  }, [drift]);

  const topGlowStyle = useAnimatedStyle(() => ({
    opacity: 0.5 + drift.value * 0.2,
    transform: [{ translateY: drift.value * 12 }],
  }));

  const bottomGlowStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + (1 - drift.value) * 0.15,
    transform: [{ translateY: -drift.value * 8 }],
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Animated.View
        style={[
          styles.glow,
          styles.topGlow,
          { backgroundColor: theme.glow },
          topGlowStyle,
        ]}
      />
      <Animated.View
        style={[
          styles.glow,
          styles.bottomGlow,
          { backgroundColor: HandSee.accentMuted },
          bottomGlowStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    borderRadius: 999,
  },
  topGlow: {
    width: 280,
    height: 280,
    top: -80,
    right: -60,
  },
  bottomGlow: {
    width: 220,
    height: 220,
    bottom: 120,
    left: -40,
  },
});
