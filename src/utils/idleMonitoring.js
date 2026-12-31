/**
 * Idle-time monitoring utilities for FleetPulse.
 * Calculates stationary duration, total idle hours, and excessive idle warnings.
 */

export const EXCESSIVE_IDLE_MINUTES = 30;

export function calculateStationaryDuration(lastMovedMs, nowMs = Date.now()) {
  if (!lastMovedMs || nowMs <= lastMovedMs) return 0;
  return Math.floor((nowMs - lastMovedMs) / 60000);
}

export function formatIdleHours(totalMinutes) {
  if (!totalMinutes || totalMinutes <= 0) return '0m';
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

export function isExcessiveIdle(stationaryMinutes) {
  return stationaryMinutes >= EXCESSIVE_IDLE_MINUTES;
}

export function getIdleVehicleStatus(speedKmh, stationaryMinutes) {
  if (speedKmh > 2) return 'Moving';
  if (isExcessiveIdle(stationaryMinutes)) return 'Excessive Idle';
  return 'Idle';
}

export const SIMULATED_GPS_UPDATES = [
  {
    id: 'GPS-101',
    vehicleNumber: 'KA-01-FP-4821',
    driver: 'Rajesh Kumar',
    speedKmh: 54,
    stationaryMinutes: 0,
    totalIdleMinutes: 22,
    location: 'Bengaluru Ring Road, KM 14',
  },
  {
    id: 'GPS-102',
    vehicleNumber: 'DL-04-FP-2219',
    driver: 'Amit Sharma',
    speedKmh: 0,
    stationaryMinutes: 42,
    totalIdleMinutes: 95,
    location: 'Gurugram Hub, Bay 3',
  },
  {
    id: 'GPS-103',
    vehicleNumber: 'TS-07-FP-6158',
    driver: 'Nikhil Reddy',
    speedKmh: 0,
    stationaryMinutes: 18,
    totalIdleMinutes: 45,
    location: 'Hyderabad Logistics Park',
  },
  {
    id: 'GPS-104',
    vehicleNumber: 'MH-12-FP-9034',
    driver: 'Suresh Patil',
    speedKmh: 62,
    stationaryMinutes: 0,
    totalIdleMinutes: 15,
    location: 'Pune-Mumbai Expressway, KM 42',
  },
];
