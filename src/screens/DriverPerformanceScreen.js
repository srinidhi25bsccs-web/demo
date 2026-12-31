import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import theme from '../theme/theme';
import { rankDrivers, SAMPLE_DRIVER_METRICS } from '../utils/driverPerformance';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

function getScoreColor(score) {
  if (score >= 80) return colors.success;
  if (score >= 60) return colors.warning;
  return colors.danger;
}

export default function DriverPerformanceScreen() {
  const rankedDrivers = useMemo(
    () => rankDrivers(SAMPLE_DRIVER_METRICS),
    []
  );

  const renderItem = ({ item }) => {
    const scoreColor = getScoreColor(item.score);
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>#{item.rank}</Text>
          </View>
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>{item.name}</Text>
            <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
          </View>
          <View style={styles.scoreBox}>
            <Text style={[styles.scoreValue, { color: scoreColor }]}>
              {item.score}
            </Text>
            <Text style={styles.scoreLabel}>Score</Text>
          </View>
        </View>

        <View style={styles.metricsGrid}>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Total Trips</Text>
            <Text style={styles.metricValue}>{item.totalTrips}</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Distance</Text>
            <Text style={styles.metricValue}>{item.totalDistanceKm} km</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Avg Duration</Text>
            <Text style={styles.metricValue}>{item.avgDuration}</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Idle Time</Text>
            <Text style={styles.metricValue}>{item.idleMinutes} min</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Fuel Used</Text>
            <Text style={styles.metricValue}>{item.fuelConsumedLiters} L</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={rankedDrivers}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  rankBadge: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  rankText: {
    color: colors.textInverse,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.text,
  },
  vehicleNumber: {
    fontSize: fonts.size.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  scoreBox: {
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
  },
  scoreLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
  metricItem: {
    width: '30%',
  },
  metricLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  metricValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.text,
    marginTop: 2,
  },
});
