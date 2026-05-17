import { router, Stack } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FadeInView } from '@/components/ui/fade-in-view';
import { Radius, Spacing } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

export default function JoinSessionScreen() {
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
          <Text style={[styles.title, { color: theme.text }]}>Join a session</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Enter the code shared with you to connect.
          </Text>
          <Card>
            <TextInput
              placeholder="Session code"
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.input,
                {
                  color: theme.text,
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.border,
                },
              ]}
              autoCapitalize="characters"
              autoCorrect={false}
            />
          </Card>
          <Button label="Join" onPress={() => {}} />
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
  input: {
    height: 52,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.md,
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 2,
    textAlign: 'center',
  },
});
