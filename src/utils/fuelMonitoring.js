/**
 * Fuel monitoring utilities, efficiency calculations, and low-fuel alerts.
 */

export const LOW_FUEL_THRESHOLD = 20;

export function calculateFuelEfficiency(distanceKm, fuelConsumed) {
  if (!fuelConsumed || fuelConsumed <= 0) return '0.0';
  return (distanceKm / fuelConsumed).toFixed(1);
}

export function isLowFuel(fuelLevel) {
  return fuelLevel <= LOW_FUEL_THRESHOLD;
}

export function getFuelLevelColor(fuelLevel, colors) {
  if (fuelLevel <= LOW_FUEL_THRESHOLD) return colors.danger;
  if (fuelLevel <= 40) return colors.warning;
  return colors.success;
}

export const SAMPLE_FUEL_READINGS = [
  {
    id: 'FL-101',
    vehicleNumber: 'KA-01-FP-4821',
    fuelType: 'Diesel',
    fuelLevel: 72,
    fuelConsumed: 48,
    distanceKm: 312,
  },
  {
    id: 'FL-102',
    vehicleNumber: 'MH-12-FP-9034',
    fuelType: 'Diesel',
    fuelLevel: 16,
    fuelConsumed: 62,
    distanceKm: 384,
  },
  {
    id: 'FL-103',
    vehicleNumber: 'DL-04-FP-2219',
    fuelType: 'Electric',
    fuelLevel: 85,
    fuelConsumed: 18,
    distanceKm: 140,
  },
  {
    id: 'FL-104',
    vehicleNumber: 'TN-09-FP-7740',
    fuelType: 'CNG',
    fuelLevel: 14,
    fuelConsumed: 35,
    distanceKm: 245,
  },
  {
    id: 'FL-105',
    vehicleNumber: 'GJ-05-FP-3312',
    fuelType: 'Diesel',
    fuelLevel: 54,
    fuelConsumed: 40,
    distanceKm: 268,
  },
];
