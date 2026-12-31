import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { useAuth } from '../context/AuthContext';
import theme from '../theme/theme';
import {
  validateEmail,
  validatePhone,
  validateRequired,
} from '../utils/validation';

const { colors, fonts, spacing, borderRadius, shadows } = theme;

const SAMPLE_DRIVERS = [
  {
    id: 'DR-101',
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@fleetpulse.com',
    assignedVehicle: 'KA-01-FP-4821',
    status: 'Active',
  },
  {
    id: 'DR-102',
    name: 'Suresh Patil',
    phone: '+91 98230 11223',
    email: 'suresh.patil@fleetpulse.com',
    assignedVehicle: 'MH-12-FP-9034',
    status: 'Active',
  },
  {
    id: 'DR-103',
    name: 'Amit Sharma',
    phone: '+91 99100 44556',
    email: 'amit.sharma@fleetpulse.com',
    assignedVehicle: 'DL-04-FP-2219',
    status: 'Off Duty',
  },
];

const STATUS_OPTIONS = ['Active', 'Off Duty'];

export default function DriversScreen() {
  const { user } = useAuth();
  const storageKey = `@fleetpulse_drivers_${user?.id || 'default'}`;

  const [drivers, setDrivers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [assignedVehicle, setAssignedVehicle] = useState('');
  const [status, setStatus] = useState('Active');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        setDrivers(raw ? JSON.parse(raw) : SAMPLE_DRIVERS);
      } catch {
        setDrivers(SAMPLE_DRIVERS);
      }
    };
    loadDrivers();
  }, [storageKey]);

  const persistDrivers = async (nextDrivers) => {
    setDrivers(nextDrivers);
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(nextDrivers));
    } catch {
      // Ignore storage write errors
    }
  };

  const filteredDrivers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return drivers;
    return drivers.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.phone.toLowerCase().includes(q) ||
        d.email.toLowerCase().includes(q) ||
        d.assignedVehicle.toLowerCase().includes(q)
    );
  }, [drivers, searchQuery]);

  const openModal = (driver = null) => {
    setEditingDriver(driver);
    setName(driver?.name || '');
    setPhone(driver?.phone || '');
    setEmail(driver?.email || '');
    setAssignedVehicle(driver?.assignedVehicle || '');
    setStatus(driver?.status || 'Active');
    setErrors({});
    setModalVisible(true);
  };

  const handleSave = async () => {
    const nextErrors = {};
    const nameErr = validateRequired(name, 'Driver name');
    const phoneErr = validatePhone(phone);
    const emailErr = validateEmail(email);
    const vehicleErr = validateRequired(assignedVehicle, 'Assigned vehicle');

    if (nameErr) nextErrors.name = nameErr;
    if (phoneErr) nextErrors.phone = phoneErr;
    if (emailErr) nextErrors.email = emailErr;
    if (vehicleErr) nextErrors.assignedVehicle = vehicleErr;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record = {
      id: editingDriver?.id || `DR-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      assignedVehicle: assignedVehicle.trim().toUpperCase(),
      status,
    };

    const nextDrivers = editingDriver
      ? drivers.map((d) => (d.id === editingDriver.id ? record : d))
      : [record, ...drivers];

    await persistDrivers(nextDrivers);
    setModalVisible(false);
    Alert.alert(
      editingDriver ? 'Driver Updated' : 'Driver Added',
      `${record.name} has been ${editingDriver ? 'updated' : 'added'} successfully.`
    );
  };

  const handleDelete = (driver) => {
    Alert.alert(
      'Delete Driver',
      `Remove ${driver.name} from FleetPulse?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await persistDrivers(drivers.filter((d) => d.id !== driver.id));
            Alert.alert('Driver Deleted', `${driver.name} has been removed.`);
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => {
    const isActive = item.status === 'Active';
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.driverName}>{item.name}</Text>
            <Text style={styles.vehicle}>{item.assignedVehicle}</Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: isActive
                  ? colors.successLight
                  : colors.warningLight,
              },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: isActive ? colors.success : colors.warning },
              ]}
            >
              {item.status}
            </Text>
          </View>
        </View>

        <Text style={styles.metaText}>{item.phone}</Text>
        <Text style={styles.metaText}>{item.email}</Text>

        <View style={styles.cardActions}>
          <TouchableOpacity onPress={() => openModal(item)}>
            <Text style={styles.editAction}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item)}>
            <Text style={styles.deleteAction}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search drivers by name, phone, email, or vehicle..."
          placeholderTextColor={colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <FlatList
        data={filteredDrivers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No drivers found.</Text>
        }
      />

      <View style={styles.footer}>
        <AppButton title="Add Driver" onPress={() => openModal()} />
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingDriver ? 'Edit Driver' : 'Add Driver'}
            </Text>

            <AppInput
              label="Driver Name"
              value={name}
              onChangeText={setName}
              placeholder="e.g. Rajesh Kumar"
              autoCapitalize="words"
              error={errors.name}
            />
            <AppInput
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              placeholder="e.g. +91 98765 43210"
              keyboardType="phone-pad"
              error={errors.phone}
            />
            <AppInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="driver@fleetpulse.com"
              keyboardType="email-address"
              error={errors.email}
            />
            <AppInput
              label="Assigned Vehicle"
              value={assignedVehicle}
              onChangeText={setAssignedVehicle}
              placeholder="e.g. KA-01-FP-4821"
              autoCapitalize="characters"
              error={errors.assignedVehicle}
            />

            <View style={styles.statusRow}>
              {STATUS_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[
                    styles.statusChip,
                    status === opt && styles.statusChipActive,
                  ]}
                  onPress={() => setStatus(opt)}
                >
                  <Text
                    style={[
                      styles.statusChipText,
                      status === opt && styles.statusChipTextActive,
                    ]}
                  >
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <AppButton title="Save" onPress={handleSave} />
              <AppButton
                title="Cancel"
                variant="outline"
                onPress={() => setModalVisible(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchContainer: { padding: spacing.lg, paddingBottom: spacing.sm },
  searchInput: {
    height: 46,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    fontSize: fonts.size.sm,
    color: colors.text,
  },
  listContent: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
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
    marginBottom: spacing.xs,
  },
  driverName: {
    fontSize: fonts.size.md,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
  },
  vehicle: {
    fontSize: fonts.size.xs,
    color: colors.secondary,
    fontWeight: fonts.weight.semiBold,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: { fontSize: fonts.size.xs, fontWeight: fonts.weight.bold },
  metaText: {
    fontSize: fonts.size.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.lg,
    marginTop: spacing.sm,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  editAction: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.primary,
  },
  deleteAction: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.danger,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: spacing.xl,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  modalTitle: {
    fontSize: fonts.size.xl,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  statusRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  statusChip: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  statusChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  statusChipText: {
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.semiBold,
    color: colors.textSecondary,
  },
  statusChipTextActive: { color: colors.textInverse },
  modalActions: { gap: spacing.sm },
});
