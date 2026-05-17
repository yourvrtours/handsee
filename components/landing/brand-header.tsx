import { StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

import { FadeInView } from '../ui/fade-in-view';
import { LogoMark } from './logo-mark';

export function BrandHeader() {
  const theme = useHandSeeTheme();

  return (
    <View style={styles.container}>
      <FadeInView delay={0} duration={600}>
        <LogoMark />
      </FadeInView>
      <FadeInView delay={120} duration={600}>
        <Text style={[styles.title, { color: theme.text }]}>HandSee</Text>
      </FadeInView>
      <FadeInView delay={220} duration={600}>
        <Text style={[styles.tagline, { color: theme.textSecondary }]}>See what they see</Text>
      </FadeInView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  title: {
    fontSize: 40,
    fontWeight: '700',
    letterSpacing: -1.2,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 18,
    fontWeight: '400',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
});
