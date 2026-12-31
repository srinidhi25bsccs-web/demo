import React from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const FLEET_STATS = [
  { label: 'Total Vehicles', value: '24', color: colors.primary },
  { label: 'Active Vehicles', value: '18', color: colors.success },
  { label: 'Idle Vehicles', value: '4', color: colors.warning },
  { label: 'Maintenance Due', value: '2', color: colors.danger },
];

const SHORTCUTS = [
  { title: 'Vehicles', subtitle: 'Manage fleet units', route: 'Vehicles' },
  { title: 'Trips', subtitle: 'Active & past routes', route: 'Trips' },
  { title: 'Fuel', subtitle: 'Logs & efficiency', route: 'Fuel' },
  { title: 'Tracking', subtitle: 'Live GPS map', route: 'Tracking' },
  { title: 'Maintenance', subtitle: 'Service & alerts', route: 'Maintenance' },
  { title: 'Drivers', subtitle: 'Manage drivers', route: 'Drivers' },
  {
    title: 'Driver Performance',
    subtitle: 'Rankings & scores',
    route: 'DriverPerformance',
  },
  { title: 'Reports', subtitle: 'Analytics & exports', route: 'Reports' },
];

export default function DashboardScreen({ navigation, onLogout }) {
  const { user, logout } = useAuth();
  const performLogout = onLogout || logout;

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const handleLogoutPress = () => {
    if (Platform.OS === 'web') {
      const confirmed =
        typeof window !== 'undefined' && typeof window.confirm === 'function'
          ? window.confirm('Are you sure you want to log out of FleetPulse?')
          : true;
      if (confirmed) {
        performLogout?.();
      }
      return;
    }

    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out of FleetPulse?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: performLogout },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Greeting Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Hello, {user?.name || 'Fleet Manager'}
        </Text>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>

      {/* KPI Cards */}
      <View style={styles.statsGrid}>
        {FLEET_STATS.map((stat) => (
          <View key={stat.label} style={styles.statCard}>
            <View
              style={[styles.statAccent, { backgroundColor: stat.color }]}
            />
            <Text style={[styles.statValue, { color: stat.color }]}>
              {stat.value}
            </Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Navigation Shortcuts */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.shortcutsList}>
        {SHORTCUTS.map((item) => (
          <TouchableOpacity
            key={item.route}
            style={styles.shortcutCard}
            onPress={() => navigation?.navigate(item.route)}
            activeOpacity={0.8}
          >
            <View>
              <Text style={styles.shortcutTitle}>{item.title}</Text>
              <Text style={styles.shortcutSubtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.shortcutArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout */}
      <AppButton
        title="Logout"
        variant="outline"
        onPress={handleLogoutPress}
        style={styles.logoutButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: fonts.size.xxl,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  date: {
    marginTop: spacing.xs,
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  statCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...shadows.sm,
  },
  statAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  statValue: {
    fontSize: fonts.size.xxl,
    fontWeight: fonts.weight.bold,
    marginTop: spacing.xs,
  },
  statLabel: {
    marginTop: spacing.xs,
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
    fontWeight: fonts.weight.medium,
  },
  sectionTitle: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  shortcutsList: {
    marginBottom: spacing.xl,
  },
  shortcutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  shortcutTitle: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.semiBold,
    color: colors.text,
  },
  shortcutSubtitle: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  shortcutArrow: {
    fontSize: fonts.size.xl,
    color: colors.primary,
    fontWeight: fonts.weight.bold,
  },
  logoutButton: {
    marginTop: spacing.sm,
  },
});
