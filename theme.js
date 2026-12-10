import { DefaultTheme } from '@react-navigation/native';
import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F5F6F8',
  surface: '#FFFFFF',
  text: '#17212C',
  muted: '#505E6D',
  border: '#D9E0E7',
  accent: '#11695C',
  onAccent: '#FFFFFF',
  error: '#9B1C1C',
};

export const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    primary: colors.accent,
  },
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { card: 12, round: 30 };
export const sizes = {
  icon: 20,
  tabIcon: 24,
  control: 44,
  tabBar: 55,
  tabCutout: 50,
  uploadButton: 60,
  tabClearance: 90,
  listingImageHeight: 200,
  detailsImageHeight: 280,
  preview: 200,
  carouselWidthRatio: 0.8,
  carouselGapRatio: 0.03,
};

export const typography = {
  title: { fontSize: 28, fontWeight: '700', color: colors.text },
  heading: { fontSize: 21, fontWeight: '600', color: colors.text },
  body: { fontSize: 16, lineHeight: 24, color: colors.text },
  caption: { fontSize: 14, lineHeight: 20, color: colors.muted },
};

export const ui = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.card,
  },
  input: {
    ...typography.body,
    minHeight: sizes.control,
    paddingHorizontal: spacing.md,
  },
  button: {
    minHeight: sizes.control,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius.card,
  },
  buttonText: { ...typography.body, fontWeight: '600', color: colors.onAccent },
  disabled: { opacity: 0.6 },
  error: { ...typography.body, color: colors.error },
});
