import { ActivityIndicator, StyleSheet, Text, type TextStyle, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useHandSeeTheme } from '@/hooks/use-handsee-theme';

import { PressableScale } from './pressable-scale';

type ButtonVariant = 'primary' | 'secondary';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  labelStyle?: TextStyle;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  labelStyle,
}: ButtonProps) {
  const theme = useHandSeeTheme();
  const isPrimary = variant === 'primary';

  const containerStyle: ViewStyle = isPrimary
    ? { backgroundColor: theme.buttonPrimary, borderColor: 'transparent' }
    : {
        backgroundColor: theme.buttonSecondary,
        borderColor: theme.buttonSecondaryBorder,
      };

  const textStyle: TextStyle = {
    color: isPrimary ? theme.buttonPrimaryText : theme.buttonSecondaryText,
  };

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.button, containerStyle, disabled && styles.disabled, style]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading }}>
      {loading ? (
        <ActivityIndicator color={textStyle.color} />
      ) : (
        <Text style={[styles.label, textStyle, labelStyle]}>{label}</Text>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  label: {
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  disabled: {
    opacity: 0.5,
  },
});
