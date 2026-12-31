import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const TIME_FILTERS = ['Daily', 'Weekly', 'Monthly'];

const REPORT_DATA = {
  Daily: {
    totalTrips: 14,
    distance: '420 km',
    fuelConsumption: '64 L',
    idleHours: '2.5 hrs',
    vehicleStatus: '18 Active • 4 Idle • 2 Maint.',
    maintenance: '2 Overdue • 2 Upcoming',
    topDriver: 'Rajesh Kumar (92)',
    usageChart: [
      { label: '6AM', value: 25 },
      { label: '10AM', value: 70 },
      { label: '2PM', value: 90 },
      { label: '6PM', value: 55 },
    ],
    fuelChart: [
      { label: 'KA-01', value: 18 },
      { label: 'MH-12', value: 22 },
      { label: 'GJ-05', value: 14 },
      { label: 'TS-07', value: 10 },
    ],
    driverChart: [
      { label: 'Rajesh', value: 92 },
      { label: 'Vikram', value: 86 },
      { label: 'Suresh', value: 81 },
      { label: 'Amit', value: 68 },
    ],
  },
  Weekly: {
    totalTrips: 86,
    distance: '2,840 km',
    fuelConsumption: '410 L',
    idleHours: '14.2 hrs',
    vehicleStatus: '18 Active • 4 Idle • 2 Maint.',
    maintenance: '2 Overdue • 3 Upcoming',
    topDriver: 'Rajesh Kumar (91)',
    usageChart: [
      { label: 'Mon', value: 75 },
      { label: 'Wed', value: 95 },
      { label: 'Fri', value: 85 },
      { label: 'Sun', value: 45 },
    ],
    fuelChart: [
      { label: 'KA-01', value: 120 },
      { label: 'MH-12', value: 140 },
      { label: 'GJ-05', value: 90 },
      { label: 'TS-07', value: 60 },
    ],
    driverChart: [
      { label: 'Rajesh', value: 91 },
      { label: 'Vikram', value: 85 },
      { label: 'Suresh', value: 79 },
      { label: 'Amit', value: 66 },
    ],
  },
  Monthly: {
    totalTrips: 342,
    distance: '11,650 km',
    fuelConsumption: '1,680 L',
    idleHours: '52.0 hrs',
    vehicleStatus: '18 Active • 4 Idle • 2 Maint.',
    maintenance: '2 Overdue • 5 Upcoming',
    topDriver: 'Rajesh Kumar (93)',
    usageChart: [
      { label: 'Wk 1', value: 70 },
      { label: 'Wk 2', value: 88 },
      { label: 'Wk 3', value: 92 },
      { label: 'Wk 4', value: 80 },
    ],
    fuelChart: [
      { label: 'KA-01', value: 490 },
      { label: 'MH-12', value: 520 },
      { label: 'GJ-05', value: 390 },
      { label: 'TS-07', value: 280 },
    ],
    driverChart: [
      { label: 'Rajesh', value: 93 },
      { label: 'Vikram', value: 88 },
      { label: 'Suresh', value: 82 },
      { label: 'Amit', value: 70 },
    ],
  },
};

function BarChartCard({ title, data, barColor, unit = '' }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>{title}</Text>
      <View style={styles.barsRow}>
        {data.map((item) => {
          const heightPercent = Math.max(10, Math.round((item.value / maxVal) * 100));
          return (
            <View key={item.label} style={styles.barColumn}>
              <Text style={styles.barValue}>
                {item.value}
                {unit}
              </Text>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    { height: `${heightPercent}%`, backgroundColor: barColor },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{item.label}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default function ReportsScreen() {
  const [period, setPeriod] = useState('Weekly');
  const data = REPORT_DATA[period];

  const summaryItems = [
    { label: 'Total Trips', value: String(data.totalTrips) },
    { label: 'Distance', value: data.distance },
    { label: 'Fuel Used', value: data.fuelConsumption },
    { label: 'Idle Hours', value: data.idleHours },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Period Filters */}
      <View style={styles.filtersRow}>
        {TIME_FILTERS.map((item) => {
          const isActive = period === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
              onPress={() => setPeriod(item)}
            >
              <Text
                style={[
                  styles.filterText,
                  isActive && styles.filterTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Summary KPI Grid */}
      <View style={styles.kpiGrid}>
        {summaryItems.map((item) => (
          <View key={item.label} style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{item.value}</Text>
            <Text style={styles.kpiLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* Status & Maintenance Overview */}
      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Vehicle Status</Text>
        <Text style={styles.infoValue}>{data.vehicleStatus}</Text>
        <Text style={[styles.infoLabel, { marginTop: spacing.sm }]}>
          Maintenance
        </Text>
        <Text style={styles.infoValue}>{data.maintenance}</Text>
        <Text style={[styles.infoLabel, { marginTop: spacing.sm }]}>
          Top Driver
        </Text>
        <Text style={styles.infoValue}>{data.topDriver}</Text>
      </View>

      {/* Charts */}
      <BarChartCard
        title="Fleet Usage (%)"
        data={data.usageChart}
        barColor={colors.primary}
        unit="%"
      />
      <BarChartCard
        title="Fuel Consumption (L)"
        data={data.fuelChart}
        barColor={colors.secondary}
        unit="L"
      />
      <BarChartCard
        title="Driver Performance (Score)"
        data={data.driverChart}
        barColor={colors.success}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  filtersRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  filterChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.textSecondary,
  },
  filterTextActive: { color: colors.textInverse },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  kpiCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  kpiValue: {
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  kpiLabel: {
    fontSize: fonts.size.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  infoLabel: { fontSize: fonts.size.xs, color: colors.textMuted },
  infoValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.text,
    marginTop: 2,
  },
  chartCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  chartTitle: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  barsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 140,
  },
  barColumn: { alignItems: 'center', flex: 1 },
  barValue: {
    fontSize: fonts.size.xs,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  barTrack: {
    width: 24,
    height: 90,
    backgroundColor: colors.divider,
    borderRadius: borderRadius.sm,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: { width: '100%', borderRadius: borderRadius.sm },
  barLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});
