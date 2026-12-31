import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const STATUS_STYLES = {
  Active: {
    bg: colors.successLight,
    text: colors.success,
  },
  Idle: {
    bg: colors.warningLight,
    text: colors.warning,
  },
  Maintenance: {
    bg: colors.dangerLight,
    text: colors.danger,
  },
};

/**
 * Reusable card displaying a fleet vehicle's key details and status badge.
 */
export default function VehicleCard({ vehicle, onPress }) {
  const statusStyle = STATUS_STYLES[vehicle.status] || {
    bg: colors.divider,
    text: colors.textSecondary,
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress?.(vehicle)}
      activeOpacity={onPress ? 0.85 : 1}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.registration}>{vehicle.registrationNumber}</Text>
          <Text style={styles.model}>{vehicle.model}</Text>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
          <Text style={[styles.statusText, { color: statusStyle.text }]}>
            {vehicle.status}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Type</Text>
          <Text style={styles.detailValue}>{vehicle.type}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Driver</Text>
          <Text style={styles.detailValue}>{vehicle.driver}</Text>
        </View>
      </View>

      <View style={styles.locationRow}>
        <Text style={styles.detailLabel}>Location</Text>
        <Text style={styles.locationValue} numberOfLines={1}>
          {vehicle.location}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  registration: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  model: {
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.bold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.sm,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  detailValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.medium,
    color: colors.text,
    marginTop: 2,
  },
  locationRow: {
    marginTop: spacing.xs,
  },
  locationValue: {
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
