import { router, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FadeInView } from '@/components/ui/fade-in-view';
import { Spacing } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

export default function StartSessionScreen() {
  const theme = useHandSeeTheme();
  const insets = useSafeAreaInsets();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View
        style={[
          styles.screen,
          {
            backgroundColor: theme.background,
            paddingTop: insets.top + Spacing.lg,
            paddingBottom: insets.bottom + Spacing.lg,
          },
        ]}>
        <FadeInView style={styles.content}>
          <Text style={[styles.title, { color: theme.text }]}>Start a session</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Your session link will appear here. Share it so others can see your screen.
          </Text>
          <Card elevated>
            <Text style={[styles.codeLabel, { color: theme.textSecondary }]}>Session code</Text>
            <Text style={[styles.code, { color: theme.text }]}>— — — — — —</Text>
          </Card>
          <Button label="Go back" variant="secondary" onPress={() => router.back()} />
        </FadeInView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  content: {
    flex: 1,
    gap: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  codeLabel: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  code: {
    fontSize: 32,
    fontWeight: '600',
    letterSpacing: 4,
    fontVariant: ['tabular-nums'],
  },
});
