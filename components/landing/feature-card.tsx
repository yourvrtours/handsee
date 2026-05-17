import { StyleSheet, Text, View } from 'react-native';

import { HandSee, Spacing } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

import { Card } from '../ui/card';
import { FadeInView } from '../ui/fade-in-view';

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  delay?: number;
};

export function FeatureCard({ icon, title, description, delay = 0 }: FeatureCardProps) {
  const theme = useHandSeeTheme();

  return (
    <FadeInView delay={delay} duration={550}>
      <Card style={styles.card}>
        <View style={[styles.iconBadge, { backgroundColor: HandSee.accentMuted }]}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.description, { color: theme.textSecondary }]}>{description}</Text>
      </Card>
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.sm,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 18,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
});
