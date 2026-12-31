import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import theme from '../theme/theme';
import {
  calculateFuelEfficiency,
  getFuelLevelColor,
  isLowFuel,
  SAMPLE_FUEL_READINGS,
} from '../utils/fuelMonitoring';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

export default function FuelMonitoringScreen() {
  const lowFuelCount = SAMPLE_FUEL_READINGS.filter((r) =>
    isLowFuel(r.fuelLevel)
  ).length;

  const renderItem = ({ item }) => {
    const levelColor = getFuelLevelColor(item.fuelLevel, colors);
    const lowFuel = isLowFuel(item.fuelLevel);
    const efficiency = calculateFuelEfficiency(
      item.distanceKm,
      item.fuelConsumed
    );
    const unit = item.fuelType === 'Electric' ? 'km/kWh' : 'km/L';
    const consumedUnit = item.fuelType === 'Electric' ? 'kWh' : 'L';

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
            <Text style={styles.fuelType}>{item.fuelType}</Text>
          </View>
          {lowFuel ? (
            <View style={styles.alertBadge}>
              <Text style={styles.alertText}>LOW FUEL</Text>
            </View>
          ) : null}
        </View>

        {/* Fuel Level Bar */}
        <View style={styles.levelRow}>
          <Text style={styles.label}>Fuel Level</Text>
          <Text style={[styles.levelValue, { color: levelColor }]}>
            {item.fuelLevel}%
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${item.fuelLevel}%`, backgroundColor: levelColor },
            ]}
          />
        </View>

        {/* Metrics */}
        <View style={styles.metricsRow}>
          <View style={styles.metricItem}>
            <Text style={styles.label}>Fuel Consumed</Text>
            <Text style={styles.metricValue}>
              {item.fuelConsumed} {consumedUnit}
            </Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.label}>Efficiency</Text>
            <Text style={styles.metricValue}>
              {efficiency} {unit}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {lowFuelCount > 0 ? (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Alert: {lowFuelCount}{' '}
            {lowFuelCount === 1 ? 'vehicle has' : 'vehicles have'} low fuel
            (≤20%)
          </Text>
        </View>
      ) : null}

      <FlatList
        data={SAMPLE_FUEL_READINGS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  banner: {
    backgroundColor: colors.dangerLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.danger,
  },
  bannerText: {
    color: colors.danger,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
  },
  listContent: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  vehicleNumber: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  fuelType: {
    fontSize: fonts.size.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  alertBadge: {
    backgroundColor: colors.dangerLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  alertText: {
    color: colors.danger,
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.bold,
  },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  levelValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.divider,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
  },
  metricItem: {
    flex: 1,
  },
  metricValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.text,
    marginTop: 2,
  },
});
