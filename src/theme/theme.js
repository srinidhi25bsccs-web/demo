/**
 * FleetPulse Design System & Theme
 * Centralized color palette, typography, spacing, border radii, and shadows.
 */

export const COLORS = {
  // Brand
  primary: '#0F4C81',       // Deep Fleet Navy
  primaryLight: '#1E6BB8',
  primaryDark: '#09345A',
  secondary: '#00A896',     // Teal Accent
  secondaryLight: '#33C1B1',
  secondaryDark: '#007A6D',

  // Surfaces & Backgrounds
  background: '#F4F6F9',    // Soft Cool Gray
  card: '#FFFFFF',          // Pure White Surface
  surfaceElevated: '#F9FAFC',
  border: '#E2E8F0',
  divider: '#EDF2F7',

  // Typography
  text: '#1A202C',          // Primary Charcoal
  textSecondary: '#4A5568', // Muted Slate
  textMuted: '#718096',     // Subtle Gray
  textInverse: '#FFFFFF',

  // Semantic Status
  success: '#10B981',       // Emerald Green
  successLight: '#D1FAE5',
  warning: '#F59E0B',       // Amber
  warningLight: '#FEF3C7',
  danger: '#EF4444',        // Crimson Red
  dangerLight: '#FEE2E2',
};

export const FONTS = {
  family: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    xxxl: 34,
  },
  weight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 15,
    elevation: 6,
  },
};

const theme = {
  colors: COLORS,
  fonts: FONTS,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  shadows: SHADOWS,
};

export default theme;
