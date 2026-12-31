import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const SERVICE_CATEGORIES = [
  'All',
  'Oil Change',
  'Tyre Check',
  'Engine Service',
  'General Inspection',
];

const SAMPLE_MAINTENANCE = [
  {
    id: 'MT-101',
    vehicleNumber: 'TN-09-FP-7740',
    serviceType: 'Engine Service',
    lastServiceDate: '2026-06-15',
    nextServiceDate: '2026-12-15',
    status: 'Overdue',
  },
  {
    id: 'MT-102',
    vehicleNumber: 'KA-01-FP-4821',
    serviceType: 'Oil Change',
    lastServiceDate: '2026-09-20',
    nextServiceDate: '2027-01-05',
    status: 'Upcoming',
  },
  {
    id: 'MT-103',
    vehicleNumber: 'MH-12-FP-9034',
    serviceType: 'Tyre Check',
    lastServiceDate: '2026-10-10',
    nextServiceDate: '2027-01-10',
    status: 'Upcoming',
  },
  {
    id: 'MT-104',
    vehicleNumber: 'DL-04-FP-2219',
    serviceType: 'General Inspection',
    lastServiceDate: '2026-12-01',
    nextServiceDate: '2027-06-01',
    status: 'Completed',
  },
  {
    id: 'MT-105',
    vehicleNumber: 'GJ-05-FP-3312',
    serviceType: 'Oil Change',
    lastServiceDate: '2026-05-18',
    nextServiceDate: '2026-11-18',
    status: 'Overdue',
  },
];

const STATUS_COLORS = {
  Overdue: { bg: colors.dangerLight, text: colors.danger },
  Upcoming: { bg: colors.warningLight, text: colors.warning },
  Completed: { bg: colors.successLight, text: colors.success },
};

export default function MaintenanceScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const overdueCount = SAMPLE_MAINTENANCE.filter(
    (m) => m.status === 'Overdue'
  ).length;
  const upcomingCount = SAMPLE_MAINTENANCE.filter(
    (m) => m.status === 'Upcoming'
  ).length;

  const filteredRecords = useMemo(() => {
    if (selectedCategory === 'All') return SAMPLE_MAINTENANCE;
    return SAMPLE_MAINTENANCE.filter(
      (item) => item.serviceType === selectedCategory
    );
  }, [selectedCategory]);

  const renderItem = ({ item }) => {
    const statusStyle = STATUS_COLORS[item.status] || {
      bg: colors.divider,
      text: colors.textSecondary,
    };

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.vehicleNumber}>{item.vehicleNumber}</Text>
            <Text style={styles.serviceType}>{item.serviceType}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.statusText, { color: statusStyle.text }]}>
              {item.status}
            </Text>
          </View>
        </View>

        <View style={styles.datesRow}>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Last Service</Text>
            <Text style={styles.dateValue}>{item.lastServiceDate}</Text>
          </View>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Next Service</Text>
            <Text style={styles.dateValue}>{item.nextServiceDate}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Alerts Summary */}
      <View style={styles.alertsRow}>
        <View style={[styles.alertBox, { backgroundColor: colors.dangerLight }]}>
          <Text style={[styles.alertCount, { color: colors.danger }]}>
            {overdueCount}
          </Text>
          <Text style={[styles.alertLabel, { color: colors.danger }]}>
            Overdue
          </Text>
        </View>
        <View style={[styles.alertBox, { backgroundColor: colors.warningLight }]}>
          <Text style={[styles.alertCount, { color: colors.warning }]}>
            {upcomingCount}
          </Text>
          <Text style={[styles.alertLabel, { color: colors.warning }]}>
            Upcoming
          </Text>
        </View>
      </View>

      {/* Category Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesRow}
        style={styles.categoriesContainer}
      >
        {SERVICE_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <TouchableOpacity
              key={category}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <FlatList
        data={filteredRecords}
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
  alertsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  alertBox: {
    flex: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  alertCount: {
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
  },
  alertLabel: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semiBold,
    marginTop: 2,
  },
  categoriesContainer: {
    maxHeight: 56,
  },
  categoriesRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semiBold,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.textInverse,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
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
  serviceType: {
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
  datesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
  },
  dateItem: {
    flex: 1,
  },
  dateLabel: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  dateValue: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.medium,
    color: colors.text,
    marginTop: 2,
  },
});
