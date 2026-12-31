import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { useFleet } from '../context/FleetContext';
import theme from '../theme/theme';
import { validateRequired } from '../utils/validation';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const INITIAL_TRIP_HISTORY = [
  {
    id: 'TR-201',
    vehicleNumber: 'KA-01-FP-4821',
    driver: 'Rajesh Kumar',
    startLocation: 'Bengaluru Hub',
    destination: 'Mysuru Depot',
    startTime: '08:15 AM',
    endTime: '11:05 AM',
    distance: '145 km',
    duration: '2h 50m',
  },
  {
    id: 'TR-202',
    vehicleNumber: 'MH-12-FP-9034',
    driver: 'Suresh Patil',
    startLocation: 'Pune Warehouse',
    destination: 'Navi Mumbai Port',
    startTime: '09:30 AM',
    endTime: '12:10 PM',
    distance: '118 km',
    duration: '2h 40m',
  },
];

function formatTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDuration(startMs, endMs) {
  const totalMinutes = Math.max(1, Math.round((endMs - startMs) / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

export default function TripScreen() {
  const { trips: tripHistory, addTrip } = useFleet();
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [driver, setDriver] = useState('');
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [errors, setErrors] = useState({});

  const [activeTrip, setActiveTrip] = useState(null);

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleStartTrip = () => {
    const nextErrors = {};
    const vErr = validateRequired(vehicleNumber, 'Vehicle number');
    const dErr = validateRequired(driver, 'Driver');
    const sErr = validateRequired(startLocation, 'Starting location');
    const destErr = validateRequired(destination, 'Destination');

    if (vErr) nextErrors.vehicleNumber = vErr;
    if (dErr) nextErrors.driver = dErr;
    if (sErr) nextErrors.startLocation = sErr;
    if (destErr) nextErrors.destination = destErr;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const now = new Date();
    const regNum = vehicleNumber.trim().toUpperCase();
    setActiveTrip({
      id: `TR-${Date.now()}`,
      vehicleNumber: regNum,
      driver: driver.trim(),
      startLocation: startLocation.trim(),
      destination: destination.trim(),
      startMs: now.getTime(),
      startTime: formatTime(now),
    });

    Alert.alert('Trip Started', `Trip for ${regNum} is now in progress.`);
  };

  const handleEndTrip = () => {
    if (!activeTrip) return;

    const now = new Date();
    const completedTrip = {
      id: activeTrip.id,
      vehicleNumber: activeTrip.vehicleNumber,
      driver: activeTrip.driver,
      startLocation: activeTrip.startLocation,
      destination: activeTrip.destination,
      startTime: activeTrip.startTime,
      endTime: formatTime(now),
      distance: `${Math.floor(25 + Math.random() * 95)} km`,
      duration: formatDuration(activeTrip.startMs, now.getTime()),
    };

    addTrip(completedTrip);
    setActiveTrip(null);
    setVehicleNumber('');
    setDriver('');
    setStartLocation('');
    setDestination('');

    Alert.alert(
      'Trip Completed',
      `Trip for ${completedTrip.vehicleNumber} saved (${completedTrip.distance}, ${completedTrip.duration}).`
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {activeTrip ? (
          <View style={styles.activeCard}>
            <View style={styles.activeHeader}>
              <Text style={styles.activeBadge}>TRIP IN PROGRESS</Text>
              <Text style={styles.activeTime}>
                Started {activeTrip.startTime}
              </Text>
            </View>
            <Text style={styles.activeVehicle}>{activeTrip.vehicleNumber}</Text>
            <Text style={styles.activeDriver}>Driver: {activeTrip.driver}</Text>
            <Text style={styles.activeRoute}>
              {activeTrip.startLocation} → {activeTrip.destination}
            </Text>

            <AppButton
              title="End Trip"
              onPress={handleEndTrip}
              style={styles.endButton}
            />
          </View>
        ) : (
          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Start New Trip</Text>

            <AppInput
              label="Vehicle Number"
              value={vehicleNumber}
              onChangeText={(text) => {
                setVehicleNumber(text);
                clearError('vehicleNumber');
              }}
              placeholder="e.g. KA-01-FP-4821"
              autoCapitalize="characters"
              error={errors.vehicleNumber}
            />

            <AppInput
              label="Driver"
              value={driver}
              onChangeText={(text) => {
                setDriver(text);
                clearError('driver');
              }}
              placeholder="e.g. Rajesh Kumar"
              autoCapitalize="words"
              error={errors.driver}
            />

            <AppInput
              label="Starting Location"
              value={startLocation}
              onChangeText={(text) => {
                setStartLocation(text);
                clearError('startLocation');
              }}
              placeholder="e.g. Bengaluru Hub"
              autoCapitalize="words"
              error={errors.startLocation}
            />

            <AppInput
              label="Destination"
              value={destination}
              onChangeText={(text) => {
                setDestination(text);
                clearError('destination');
              }}
              placeholder="e.g. Mysuru Depot"
              autoCapitalize="words"
              returnKeyType="done"
              error={errors.destination}
            />

            <AppButton title="Start Trip" onPress={handleStartTrip} />
          </View>
        )}

        <Text style={styles.historyHeading}>Trip History</Text>
        {tripHistory.map((trip) => (
          <View key={trip.id} style={styles.historyCard}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyVehicle}>{trip.vehicleNumber}</Text>
              <Text style={styles.historyDistance}>{trip.distance}</Text>
            </View>
            <Text style={styles.historyRoute}>
              {trip.startLocation} → {trip.destination}
            </Text>
            <Text style={styles.historyDriver}>Driver: {trip.driver}</Text>
            <View style={styles.historyMetaRow}>
              <Text style={styles.historyMeta}>
                {trip.startTime} - {trip.endTime}
              </Text>
              <Text style={styles.historyMeta}>Duration: {trip.duration}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.xl,
    ...shadows.sm,
  },
  sectionTitle: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  activeCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
    ...shadows.md,
  },
  activeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  activeBadge: {
    fontSize: fonts.size.xs,
    fontWeight: fonts.weight.bold,
    color: colors.success,
  },
  activeTime: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
  activeVehicle: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  activeDriver: {
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  activeRoute: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.medium,
    color: colors.text,
    marginVertical: spacing.sm,
  },
  endButton: {
    marginTop: spacing.sm,
    backgroundColor: colors.danger,
  },
  historyHeading: {
    fontSize: fonts.size.lg,
    fontWeight: fonts.weight.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  historyCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyVehicle: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  historyDistance: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.secondary,
  },
  historyRoute: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.medium,
    color: colors.text,
    marginTop: spacing.xs,
  },
  historyDriver: {
    fontSize: fonts.size.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  historyMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  historyMeta: {
    fontSize: fonts.size.xs,
    color: colors.textMuted,
  },
});
