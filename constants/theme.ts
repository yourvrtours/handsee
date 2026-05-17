import { Platform } from 'react-native';

export const HandSee = {
  accent: '#25D366',
  accentMuted: 'rgba(37, 211, 102, 0.15)',
};

export const Colors = {
  light: {
    text: '#1A1A1A',
    textSecondary: '#6B6B6B',
    background: '#F5F5F7',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    tint: HandSee.accent,
    icon: '#8E8E93',
    border: 'rgba(0, 0, 0, 0.08)',
    shadow: 'rgba(0, 0, 0, 0.06)',
    buttonPrimary: '#1A1A1A',
    buttonPrimaryText: '#FFFFFF',
    buttonSecondary: 'transparent',
    buttonSecondaryText: '#1A1A1A',
    buttonSecondaryBorder: 'rgba(0, 0, 0, 0.12)',
    glow: 'rgba(37, 211, 102, 0.12)',
    tabIconDefault: '#8E8E93',
    tabIconSelected: HandSee.accent,
  },
  dark: {
    text: '#F5F5F7',
    textSecondary: '#98989D',
    background: '#000000',
    surface: '#1C1C1E',
    surfaceElevated: '#2C2C2E',
    tint: HandSee.accent,
    icon: '#98989D',
    border: 'rgba(255, 255, 255, 0.1)',
    shadow: 'rgba(0, 0, 0, 0.4)',
    buttonPrimary: '#F5F5F7',
    buttonPrimaryText: '#000000',
    buttonSecondary: 'transparent',
    buttonSecondaryText: '#F5F5F7',
    buttonSecondaryBorder: 'rgba(255, 255, 255, 0.18)',
    glow: 'rgba(37, 211, 102, 0.2)',
    tabIconDefault: '#98989D',
    tabIconSelected: HandSee.accent,
  },
};

export type ThemeColors = (typeof Colors)['light'];

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
