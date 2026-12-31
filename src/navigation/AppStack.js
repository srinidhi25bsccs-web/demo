import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddVehicleScreen from '../screens/AddVehicleScreen';
import DashboardScreen from '../screens/DashboardScreen';
import DriverPerformanceScreen from '../screens/DriverPerformanceScreen';
import DriversScreen from '../screens/DriversScreen';
import FuelMonitoringScreen from '../screens/FuelMonitoringScreen';
import LiveTrackingScreen from '../screens/LiveTrackingScreen';
import MaintenanceScreen from '../screens/MaintenanceScreen';
import ReportsScreen from '../screens/ReportsScreen';
import TripScreen from '../screens/TripScreen';
import VehicleScreen from '../screens/VehicleScreen';
import theme from '../theme/theme';

const Stack = createNativeStackNavigator();

function PlaceholderScreen({ route }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>{route.name}</Text>
      <Text style={styles.placeholderText}>
        {route.name} module coming soon.
      </Text>
    </View>
  );
}

export default function AppStack({ onLogout }) {
  return (
    <Stack.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.card },
        headerTintColor: theme.colors.primary,
        headerTitleStyle: { fontWeight: theme.fonts.weight.bold },
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="Dashboard" options={{ title: 'FleetPulse' }}>
        {({ navigation }) => (
          <DashboardScreen navigation={navigation} onLogout={onLogout} />
        )}
      </Stack.Screen>
      <Stack.Screen name="Vehicles" component={VehicleScreen} />
      <Stack.Screen
        name="AddVehicle"
        component={AddVehicleScreen}
        options={({ route }) => ({
          title: route?.params?.vehicle ? 'Edit Vehicle' : 'Add Vehicle',
        })}
      />
      <Stack.Screen name="Trips" component={TripScreen} />
      <Stack.Screen name="Fuel" component={FuelMonitoringScreen} />
      <Stack.Screen
        name="Tracking"
        component={LiveTrackingScreen}
        options={{ title: 'Live Tracking' }}
      />
      <Stack.Screen name="Maintenance" component={MaintenanceScreen} />
      <Stack.Screen name="Drivers" component={DriversScreen} />
      <Stack.Screen
        name="DriverPerformance"
        component={DriverPerformanceScreen}
        options={{ title: 'Driver Performance' }}
      />
      <Stack.Screen name="Reports" component={ReportsScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  placeholderTitle: {
    fontSize: theme.fonts.size.xl,
    fontWeight: theme.fonts.weight.bold,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  placeholderText: {
    fontSize: theme.fonts.size.md,
    color: theme.colors.textSecondary,
  },
});
