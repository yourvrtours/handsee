import { type ReactNode } from 'react';
import { type ViewProps } from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

type AnimationVariant = 'fade' | 'slide';

type FadeInViewProps = ViewProps & {
  children: ReactNode;
  delay?: number;
  duration?: number;
  variant?: AnimationVariant;
};

export function FadeInView({
  children,
  delay = 0,
  duration = 500,
  variant = 'slide',
  style,
  ...rest
}: FadeInViewProps) {
  const entering =
    variant === 'fade'
      ? FadeIn.delay(delay).duration(duration)
      : FadeInDown.delay(delay).duration(duration).springify().damping(18);

  return (
    <Animated.View entering={entering} style={style} {...rest}>
      {children}
    </Animated.View>
  );
}
