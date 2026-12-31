import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import theme from '../theme/theme';

const { colors, fonts, spacing } = theme;

export default function DashboardScreen({ onLogout }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>FleetPulse Dashboard</Text>
      <Text style={styles.subtitle}>
        Your fleet overview and live vehicle tracking will appear here.
      </Text>
      <AppButton
        title="Logout"
        variant="outline"
        onPress={onLogout}
        style={styles.logoutButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: fonts.size.xxl,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fonts.size.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  logoutButton: {
    width: '100%',
  },
});
