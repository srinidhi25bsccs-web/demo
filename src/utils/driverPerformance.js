/**
 * Driver performance calculations and ranking utilities for FleetPulse.
 */

export function calculateAverageDuration(totalDurationMinutes, totalTrips) {
  if (!totalTrips || totalTrips <= 0) return '0m';
  const avg = Math.round(totalDurationMinutes / totalTrips);
  const hours = Math.floor(avg / 60);
  const minutes = avg % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

export function calculatePerformanceScore({
  totalTrips,
  totalDistanceKm,
  idleMinutes,
  fuelConsumedLiters,
}) {
  if (!totalTrips || totalTrips <= 0) return 0;

  const efficiency =
    fuelConsumedLiters > 0 ? totalDistanceKm / fuelConsumedLiters : 0;
  const efficiencyScore = Math.min(40, efficiency * 5);
  const tripScore = Math.min(35, totalTrips * 1.5);
  const idlePenalty = Math.min(25, (idleMinutes / totalTrips) * 0.8);
  const rawScore = efficiencyScore + tripScore + (25 - idlePenalty);

  return Math.max(0, Math.min(100, Math.round(rawScore)));
}

export function rankDrivers(drivers) {
  return drivers
    .map((driver) => ({
      ...driver,
      avgDuration: calculateAverageDuration(
        driver.totalDurationMinutes,
        driver.totalTrips
      ),
      score: calculatePerformanceScore(driver),
    }))
    .sort((a, b) => b.score - a.score)
    .map((driver, index) => ({
      ...driver,
      rank: index + 1,
    }));
}

export const SAMPLE_DRIVER_METRICS = [
  {
    id: 'DP-101',
    name: 'Rajesh Kumar',
    vehicleNumber: 'KA-01-FP-4821',
    totalTrips: 28,
    totalDistanceKm: 3420,
    totalDurationMinutes: 3920,
    idleMinutes: 140,
    fuelConsumedLiters: 490,
  },
  {
    id: 'DP-102',
    name: 'Suresh Patil',
    vehicleNumber: 'MH-12-FP-9034',
    totalTrips: 24,
    totalDistanceKm: 2890,
    totalDurationMinutes: 3480,
    idleMinutes: 190,
    fuelConsumedLiters: 455,
  },
  {
    id: 'DP-103',
    name: 'Amit Sharma',
    vehicleNumber: 'DL-04-FP-2219',
    totalTrips: 19,
    totalDistanceKm: 1650,
    totalDurationMinutes: 2280,
    idleMinutes: 310,
    fuelConsumedLiters: 240,
  },
  {
    id: 'DP-104',
    name: 'Vikram Patel',
    vehicleNumber: 'GJ-05-FP-3312',
    totalTrips: 22,
    totalDistanceKm: 2640,
    totalDurationMinutes: 2970,
    idleMinutes: 165,
    fuelConsumedLiters: 395,
  },
];
