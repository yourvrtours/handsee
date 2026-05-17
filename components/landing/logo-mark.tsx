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

import { HandSee, Radius } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

export function LogoMark() {
  const theme = useHandSeeTheme();
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(withTiming(1.04, { duration: 2200 }), withTiming(1, { duration: 2200 })),
      -1,
      true
    );
    return () => {
      cancelAnimation(pulse);
    };
  }, [pulse]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <View style={[styles.outer, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={[styles.inner, { backgroundColor: HandSee.accentMuted }]}>
          <View style={[styles.pupil, { backgroundColor: HandSee.accent }]} />
          <View style={[styles.highlight, { backgroundColor: theme.surface }]} />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'center',
  },
  outer: {
    width: 88,
    height: 88,
    borderRadius: Radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    width: 52,
    height: 52,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pupil: {
    width: 20,
    height: 20,
    borderRadius: Radius.full,
  },
  highlight: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: Radius.full,
    opacity: 0.9,
  },
});
