import { Platform } from 'react-native';

export const Palette = {
  primary: {
    main: '#0a7ea4',
    light: '#3da5c4',
    lighter: '#b3dde9',
    dark: '#065a76',
    darker: '#033d51',
  },
  secondary: {
    main: '#6c63ff',
    light: '#9490ff',
    lighter: '#d4d2ff',
    dark: '#4a42d4',
    darker: '#2e28a0',
  },
  accent: {
    main: '#f59e0b',
    light: '#fbbf24',
    lighter: '#fde68a',
    dark: '#d97706',
    darker: '#92400e',
  },
  neutral: {
    main: '#687076',
    light: '#9BA1A6',
    lighter: '#E1E3E5',
    dark: '#3E4347',
    darker: '#1A1D1F',
  },
  success: {
    main: '#10b981',
    light: '#34d399',
    lighter: '#a7f3d0',
    dark: '#059669',
    darker: '#065f46',
  },
  danger: {
    main: '#ef4444',
    light: '#f87171',
    lighter: '#fecaca',
    dark: '#dc2626',
    darker: '#991b1b',
  },
};

export const Colors = {
  light: {
    text: '#11181C',
    textSecondary: '#687076',
    background: '#fff',
    backgroundSecondary: '#F5F6F7',
    tint: Palette.primary.main,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: Palette.primary.main,
    border: '#E1E3E5',
    card: '#fff',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    background: '#151718',
    backgroundSecondary: '#1E2022',
    tint: '#fff',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#fff',
    border: '#3E4347',
    card: '#1E2022',
  },
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const HorizontalPadding = 16;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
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
