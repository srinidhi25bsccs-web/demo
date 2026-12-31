import React, { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { useFleet } from '../context/FleetContext';
import theme from '../theme/theme';
import { validateRequired } from '../utils/validation';

const { colors, fonts, spacing, borderRadius } = theme;

const STATUS_OPTIONS = ['Active', 'Idle', 'Maintenance'];

export default function AddVehicleScreen({ navigation, route }) {
  const { addVehicle, updateVehicle } = useFleet();
  const existingVehicle = route?.params?.vehicle;
  const isEditing = Boolean(existingVehicle);

  const [registrationNumber, setRegistrationNumber] = useState(
    existingVehicle?.registrationNumber || ''
  );
  const [model, setModel] = useState(existingVehicle?.model || '');
  const [type, setType] = useState(existingVehicle?.type || '');
  const [fuelType, setFuelType] = useState(existingVehicle?.fuelType || '');
  const [driver, setDriver] = useState(existingVehicle?.driver || '');
  const [status, setStatus] = useState(existingVehicle?.status || 'Active');
  const [errors, setErrors] = useState({});

  const modelRef = useRef(null);
  const typeRef = useRef(null);
  const fuelTypeRef = useRef(null);
  const driverRef = useRef(null);

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleSave = () => {
    const nextErrors = {};
    const regError = validateRequired(
      registrationNumber,
      'Registration number'
    );
    const modelError = validateRequired(model, 'Model');
    const typeError = validateRequired(type, 'Type');
    const fuelError = validateRequired(fuelType, 'Fuel type');
    const driverError = validateRequired(driver, 'Assigned driver');

    if (regError) nextErrors.registrationNumber = regError;
    if (modelError) nextErrors.model = modelError;
    if (typeError) nextErrors.type = typeError;
    if (fuelError) nextErrors.fuelType = fuelError;
    if (driverError) nextErrors.driver = driverError;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const savedVehicle = {
      id: existingVehicle?.id || `VH-${Date.now()}`,
      registrationNumber: registrationNumber.trim().toUpperCase(),
      model: model.trim(),
      type: type.trim(),
      fuelType: fuelType.trim(),
      driver: driver.trim(),
      status,
      location: existingVehicle?.location || 'Depot',
      lastUpdated: 'Just now',
    };

    if (isEditing) {
      updateVehicle(savedVehicle);
    } else {
      addVehicle(savedVehicle);
    }

    Alert.alert(
      isEditing ? 'Vehicle Updated' : 'Vehicle Added',
      `${savedVehicle.registrationNumber} has been ${isEditing ? 'updated' : 'added'} successfully.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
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
        <Text style={styles.title}>
          {isEditing ? 'Edit Vehicle' : 'Add New Vehicle'}
        </Text>
        <Text style={styles.subtitle}>
          {isEditing
            ? 'Update the vehicle details below'
            : 'Enter details to register a vehicle in FleetPulse'}
        </Text>

        <AppInput
          label="Registration Number"
          value={registrationNumber}
          onChangeText={(text) => {
            setRegistrationNumber(text);
            clearError('registrationNumber');
          }}
          placeholder="e.g. KA-01-FP-4821"
          autoCapitalize="characters"
          returnKeyType="next"
          onSubmitEditing={() => modelRef.current?.focus()}
          error={errors.registrationNumber}
        />

        <AppInput
          inputRef={modelRef}
          label="Model"
          value={model}
          onChangeText={(text) => {
            setModel(text);
            clearError('model');
          }}
          placeholder="e.g. Tata Prima 5530.S"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => typeRef.current?.focus()}
          error={errors.model}
        />

        <AppInput
          inputRef={typeRef}
          label="Type"
          value={type}
          onChangeText={(text) => {
            setType(text);
            clearError('type');
          }}
          placeholder="e.g. Heavy Truck, Delivery Van"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => fuelTypeRef.current?.focus()}
          error={errors.type}
        />

        <AppInput
          inputRef={fuelTypeRef}
          label="Fuel Type"
          value={fuelType}
          onChangeText={(text) => {
            setFuelType(text);
            clearError('fuelType');
          }}
          placeholder="e.g. Diesel, Electric, CNG"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => driverRef.current?.focus()}
          error={errors.fuelType}
        />

        <AppInput
          inputRef={driverRef}
          label="Assigned Driver"
          value={driver}
          onChangeText={(text) => {
            setDriver(text);
            clearError('driver');
          }}
          placeholder="e.g. Rajesh Kumar"
          autoCapitalize="words"
          returnKeyType="done"
          error={errors.driver}
        />

        <Text style={styles.statusLabel}>Status</Text>
        <View style={styles.statusRow}>
          {STATUS_OPTIONS.map((option) => {
            const isSelected = status === option;
            return (
              <TouchableOpacity
                key={option}
                style={[
                  styles.statusChip,
                  isSelected && styles.statusChipSelected,
                ]}
                onPress={() => setStatus(option)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.statusChipText,
                    isSelected && styles.statusChipTextSelected,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.actions}>
          <AppButton
            title={isEditing ? 'Update Vehicle' : 'Save Vehicle'}
            onPress={handleSave}
            style={styles.saveButton}
          />
          <AppButton
            title="Cancel"
            variant="outline"
            onPress={() => navigation.goBack()}
          />
        </View>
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
  title: {
    fontSize: fonts.size.xxl,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  statusLabel: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  statusChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
  },
  statusChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  statusChipText: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.textSecondary,
  },
  statusChipTextSelected: {
    color: colors.textInverse,
  },
  actions: {
    gap: spacing.md,
  },
  saveButton: {
    marginBottom: spacing.xs,
  },
});
