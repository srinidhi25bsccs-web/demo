import * as Location from 'expo-location';

/**
 * Location service for FleetPulse GPS tracking.
 * Designed to support single-device and future multi-vehicle tracking.
 */

export async function requestLocationPermission() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return {
    granted: status === 'granted',
    status,
  };
}

function normalizeCoords(location) {
  const { coords, timestamp } = location;
  return {
    latitude: coords.latitude,
    longitude: coords.longitude,
    speed: coords.speed ?? 0,
    heading: coords.heading ?? 0,
    accuracy: coords.accuracy ?? null,
    timestamp: timestamp || Date.now(),
  };
}

export async function getCurrentLocation() {
  const { granted } = await requestLocationPermission();
  if (!granted) {
    throw new Error('Location permission was denied.');
  }

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });
  return normalizeCoords(location);
}

export async function subscribeToLocationUpdates(
  onLocation,
  onError,
  options = {}
) {
  try {
    const { granted } = await requestLocationPermission();
    if (!granted) {
      throw new Error('Location permission was denied.');
    }

    const subscription = await Location.watchPositionAsync(
      {
        accuracy: options.accuracy || Location.Accuracy.High,
        timeInterval: options.timeInterval || 5000,
        distanceInterval: options.distanceInterval || 10,
      },
      (location) => {
        onLocation?.(normalizeCoords(location));
      }
    );

    return () => {
      subscription.remove();
    };
  } catch (err) {
    onError?.(err);
    return () => {};
  }
}

/**
 * Formats coordinates with a vehicleId for multi-vehicle tracking state.
 */
export function formatVehicleLocation(vehicleId, coords) {
  return {
    vehicleId,
    latitude: coords.latitude,
    longitude: coords.longitude,
    speed: coords.speed ?? 0,
    heading: coords.heading ?? 0,
    timestamp: coords.timestamp || Date.now(),
  };
}
