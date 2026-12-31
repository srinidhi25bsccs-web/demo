import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import AppButton from '../components/AppButton';
import theme from '../theme/theme';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const INITIAL_VEHICLE_LOCATIONS = [
  {
    id: 'VH-101',
    registrationNumber: 'KA-01-FP-4821',
    driver: 'Rajesh Kumar',
    status: 'Active',
    latitude: 12.9716,
    longitude: 77.5946,
    speedKmh: 54,
    lastUpdated: 'Just now',
  },
  {
    id: 'VH-102',
    registrationNumber: 'KA-03-FP-9034',
    driver: 'Suresh Patil',
    status: 'Idle',
    latitude: 12.9352,
    longitude: 77.6245,
    speedKmh: 0,
    lastUpdated: '3 mins ago',
  },
  {
    id: 'VH-103',
    registrationNumber: 'KA-05-FP-2219',
    driver: 'Amit Sharma',
    status: 'Maintenance',
    latitude: 12.9982,
    longitude: 77.553,
    speedKmh: 0,
    lastUpdated: '15 mins ago',
  },
];

const STATUS_PIN_COLORS = {
  Active: colors.success,
  Idle: colors.warning,
  Maintenance: colors.danger,
};

export default function LiveTrackingScreen() {
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLE_LOCATIONS);
  const [selectedVehicle, setSelectedVehicle] = useState(
    INITIAL_VEHICLE_LOCATIONS[0]
  );

  // Ready to be replaced with real-time backend GPS WebSocket/API updates
  const handleRefresh = () => {
    const updated = vehicles.map((v) => {
      if (v.status !== 'Active') return v;
      const deltaLat = (Math.random() - 0.5) * 0.008;
      const deltaLng = (Math.random() - 0.5) * 0.008;
      return {
        ...v,
        latitude: Number((v.latitude + deltaLat).toFixed(5)),
        longitude: Number((v.longitude + deltaLng).toFixed(5)),
        speedKmh: Math.floor(40 + Math.random() * 25),
        lastUpdated: 'Just now',
      };
    });

    setVehicles(updated);
    if (selectedVehicle) {
      const refreshedSelected = updated.find(
        (v) => v.id === selectedVehicle.id
      );
      if (refreshedSelected) setSelectedVehicle(refreshedSelected);
    }
    Alert.alert('Map Refreshed', 'Vehicle GPS locations have been updated.');
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 12.9716,
          longitude: 77.5946,
          latitudeDelta: 0.12,
          longitudeDelta: 0.12,
        }}
      >
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            coordinate={{
              latitude: vehicle.latitude,
              longitude: vehicle.longitude,
            }}
            title={vehicle.registrationNumber}
            description={`${vehicle.status} • ${vehicle.driver}`}
            pinColor={STATUS_PIN_COLORS[vehicle.status] || colors.primary}
            onPress={() => setSelectedVehicle(vehicle)}
          />
        ))}
      </MapView>

      {/* Vehicle Selector Chips */}
      <View style={styles.overlayBottom}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {vehicles.map((v) => {
            const isSelected = selectedVehicle?.id === v.id;
            return (
              <TouchableOpacity
                key={v.id}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => setSelectedVehicle(v)}
              >
                <Text
                  style={[
                    styles.chipText,
                    isSelected && styles.chipTextSelected,
                  ]}
                >
                  {v.registrationNumber}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Selected Vehicle Details */}
        {selectedVehicle ? (
          <View style={styles.detailsCard}>
            <View style={styles.detailsHeader}>
              <View>
                <Text style={styles.regNumber}>
                  {selectedVehicle.registrationNumber}
                </Text>
                <Text style={styles.driverText}>
                  Driver: {selectedVehicle.driver}
                </Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      STATUS_PIN_COLORS[selectedVehicle.status] ||
                      colors.primary,
                  },
                ]}
              >
                <Text style={styles.statusText}>{selectedVehicle.status}</Text>
              </View>
            </View>

            <View style={styles.coordsRow}>
              <Text style={styles.coordText}>
                Lat: {selectedVehicle.latitude} | Lng:{' '}
                {selectedVehicle.longitude}
              </Text>
              <Text style={styles.coordText}>
                {selectedVehicle.speedKmh} km/h • {selectedVehicle.lastUpdated}
              </Text>
            </View>

            <AppButton
              title="Refresh Map"
              onPress={handleRefresh}
              style={styles.refreshButton}
            />
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  map: {
    flex: 1,
  },
  overlayBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: spacing.md,
  },
  chipsRow: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: borderRadius.full,
    ...shadows.sm,
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  chipText: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.semiBold,
    color: colors.text,
  },
  chipTextSelected: {
    color: colors.textInverse,
  },
  detailsCard: {
    marginHorizontal: spacing.md,
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.lg,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  regNumber: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  driverText: {
    fontSize: fonts.size.xs,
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
    color: colors.textInverse,
  },
  coordsRow: {
    marginVertical: spacing.xs,
  },
  coordText: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  refreshButton: {
    marginTop: spacing.sm,
    height: 44,
  },
});
