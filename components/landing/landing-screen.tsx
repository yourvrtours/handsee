import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

import { Button } from '../ui/button';
import { FadeInView } from '../ui/fade-in-view';
import { AmbientBackground } from './ambient-background';
import { BrandHeader } from './brand-header';
import { FeatureCard } from './feature-card';

export function LandingScreen() {
  const insets = useSafeAreaInsets();
  const theme = useHandSeeTheme();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <AmbientBackground />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + Spacing.xl, paddingBottom: insets.bottom + Spacing.lg },
        ]}
        showsVerticalScrollIndicator={false}>
        <BrandHeader />

        <View style={styles.features}>
          <FeatureCard
            delay={320}
            icon="📱"
            title="Share your view"
            description="Let others see your screen in real time, instantly."
          />
          <FeatureCard
            delay={420}
            icon="🔗"
            title="One link to join"
            description="Send a session code. They tap and they're in."
          />
        </View>

        <FadeInView delay={520} duration={550} style={styles.actions}>
          <Button label="Start Session" onPress={() => router.push('/start')} />
          <Button label="Join Session" variant="secondary" onPress={() => router.push('/join')} />
        </FadeInView>

        <FadeInView delay={620} duration={500} variant="fade">
          <Text style={[styles.footer, { color: theme.textSecondary }]}>
            Private · Encrypted · Built for clarity
          </Text>
        </FadeInView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.xl,
  },
  features: {
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  actions: {
    gap: Spacing.md,
    marginTop: 'auto',
  },
  footer: {
    fontSize: 13,
    textAlign: 'center',
    letterSpacing: 0.2,
    marginTop: Spacing.sm,
  },
});
