import React, { createContext, useContext, useEffect, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';
import sampleVehicles from '../utils/sampleVehicles';

const FleetContext = createContext(null);

const INITIAL_TRIPS = [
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

const initialState = {
  vehicles: [],
  trips: [],
  isLoaded: false,
};

function fleetReducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return {
        ...state,
        vehicles: action.payload.vehicles,
        trips: action.payload.trips,
        isLoaded: true,
      };
    case 'RESET_DATA':
      return initialState;
    case 'ADD_VEHICLE':
      return {
        ...state,
        vehicles: [action.payload, ...state.vehicles],
      };
    case 'UPDATE_VEHICLE':
      return {
        ...state,
        vehicles: state.vehicles.map((v) =>
          v.id === action.payload.id ? action.payload : v
        ),
      };
    case 'ADD_TRIP':
      return {
        ...state,
        trips: [action.payload, ...state.trips],
      };
    default:
      return state;
  }
}

export function FleetProvider({ children }) {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(fleetReducer, initialState);

  const storageKey = user ? `@fleetpulse_fleet_${user.id}` : null;

  useEffect(() => {
    const loadUserFleet = async () => {
      if (!storageKey) {
        dispatch({ type: 'RESET_DATA' });
        return;
      }

      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          dispatch({
            type: 'LOAD_DATA',
            payload: {
              vehicles: parsed.vehicles ?? sampleVehicles,
              trips: parsed.trips ?? INITIAL_TRIPS,
            },
          });
        } else {
          dispatch({
            type: 'LOAD_DATA',
            payload: {
              vehicles: sampleVehicles,
              trips: INITIAL_TRIPS,
            },
          });
        }
      } catch {
        dispatch({
          type: 'LOAD_DATA',
          payload: {
            vehicles: sampleVehicles,
            trips: INITIAL_TRIPS,
          },
        });
      }
    };

    loadUserFleet();
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey || !state.isLoaded) return;

    AsyncStorage.setItem(
      storageKey,
      JSON.stringify({
        userId: user.id,
        vehicles: state.vehicles,
        trips: state.trips,
      })
    ).catch(() => {});
  }, [storageKey, state.vehicles, state.trips, state.isLoaded, user]);

  const addVehicle = (vehicle) => {
    dispatch({
      type: 'ADD_VEHICLE',
      payload: { ...vehicle, userId: user?.id },
    });
  };

  const updateVehicle = (vehicle) => {
    dispatch({
      type: 'UPDATE_VEHICLE',
      payload: { ...vehicle, userId: user?.id },
    });
  };

  const addTrip = (trip) => {
    dispatch({
      type: 'ADD_TRIP',
      payload: { ...trip, userId: user?.id },
    });
  };

  return (
    <FleetContext.Provider
      value={{
        vehicles: state.vehicles,
        trips: state.trips,
        isLoaded: state.isLoaded,
        addVehicle,
        updateVehicle,
        addTrip,
      }}
    >
      {children}
    </FleetContext.Provider>
  );
}

export function useFleet() {
  const context = useContext(FleetContext);
  if (!context) {
    throw new Error('useFleet must be used within a FleetProvider');
  }
  return context;
}
