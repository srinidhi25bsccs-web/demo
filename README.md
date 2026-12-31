# FleetPulse

## Description
**FleetPulse** is a smart fleet management mobile application built with React Native and Expo. It enables fleet managers to register and authenticate securely, manage vehicles and drivers, track live GPS locations, monitor fuel consumption and idle time, schedule maintenance, and view operational analytics.

---

## 5 Key Features
1. **Authentication & Persistent Sessions**: Secure local registration and login with `AsyncStorage`, form validation, and automatic session restoration on app launch.
2. **Vehicle & Driver Management**: Full CRUD (Add, Edit, Delete, Search, and Status Filtering) for fleet vehicles and drivers, persisted per user ID.
3. **Live GPS Tracking & Trip Management**: Interactive map with color-coded vehicle markers (`Active`, `Idle`, `Maintenance`), trip start/end tracking, and trip history.
4. **Fuel, Idle Time & Maintenance Monitoring**: Real-time fuel efficiency calculations with low-fuel alerts (`≤20%`), idle-time warnings, and overdue/upcoming maintenance tracking.
5. **Driver Performance & Fleet Reports**: Automated driver rankings (0–100 score) and Daily/Weekly/Monthly analytics with visual charts.

---

## Sequence of Coding
1. **Design System**: Created `src/theme/theme.js` with colors, typography, spacing, border radii, and shadows.
2. **Authentication & Navigation**: Built `WelcomeScreen`, `LoginScreen`, `RegisterScreen`, reusable `AppInput` / `AppButton` components, `AuthContext`, and `AuthStack` / `AppStack`.
3. **Core Fleet Modules**: Implemented `DashboardScreen`, `VehicleScreen`, `AddVehicleScreen`, `DriversScreen`, and `FleetContext` (`useReducer` + `AsyncStorage`).
4. **Monitoring & GPS**: Added `locationService.js` (`expo-location`), `LiveTrackingScreen` (`react-native-maps`), `TripScreen`, `FuelMonitoringScreen`, `idleMonitoring.js`, and `MaintenanceScreen`.
5. **Analytics, Polish & Testing**: Built `DriverPerformanceScreen`, `ReportsScreen`, acknowledgment popups, and Jest unit tests (`npm test`).

---

## Technical Aspects & Outcomes
- **Framework**: React Native with Expo (`expo-location`, `react-native-maps`, `@react-native-async-storage/async-storage`, `@react-navigation/native`).
- **State & Storage**: React Context API + `useReducer` (`AuthContext`, `FleetContext`) with per-user `AsyncStorage` persistence.
- **Validation & Testing**: Centralized form validation (`src/utils/validation.js`) and 16 passing Jest unit tests across 4 test suites.
- **Outcome**: A responsive, modular, and offline-capable fleet management app ready for backend API integration.

---

## How It Reaches the End User
1. **Development & Testing**: Verified locally via `npx expo start` and `npm test`.
2. **Build**: Packaged into an Android `.apk` / `.aab` (or iOS `.ipa`) using EAS Build (`eas build`).
3. **Distribution**: Delivered to fleet managers and drivers via the Google Play Store, Apple App Store, or direct enterprise `.apk` distribution.

---

## Workflow
```
App Launch → AuthContext (Check AsyncStorage Session)
  ├── Not Authenticated → AuthStack (Welcome → Login / Register)
  └── Authenticated     → AppStack (Dashboard)
                            ├── Vehicles (List / Search / Add / Edit)
                            ├── Trips (Start / End / History)
                            ├── Fuel Monitoring (Levels & Low-Fuel Alerts)
                            ├── Live Tracking (Map Markers & Refresh)
                            ├── Maintenance (Overdue & Upcoming Alerts)
                            ├── Drivers & Driver Performance (CRUD & Rankings)
                            └── Reports (Daily / Weekly / Monthly Charts)
```

---

## Future Enhancements
- **Real-Time Backend & WebSockets**: Connect `locationService.js` and `FleetContext` to a live cloud backend for real-time multi-vehicle GPS streaming.
- **Push Notifications**: Instant alerts for low fuel, excessive idle time, and overdue maintenance.
- **Exportable Reports**: PDF/CSV export for fleet usage, fuel, and driver performance reports.
- **Role-Based Access**: Separate views and permissions for Fleet Admins and Drivers.
