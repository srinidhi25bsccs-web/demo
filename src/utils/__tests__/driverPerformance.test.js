import {
  calculateAverageDuration,
  calculatePerformanceScore,
  rankDrivers,
} from '../driverPerformance';

describe('driverPerformance utilities', () => {
  test('calculateAverageDuration formats average trip duration', () => {
    expect(calculateAverageDuration(300, 2)).toBe('2h 30m');
    expect(calculateAverageDuration(90, 3)).toBe('30m');
    expect(calculateAverageDuration(100, 0)).toBe('0m');
  });

  test('calculatePerformanceScore returns bounded 0-100 score', () => {
    const score = calculatePerformanceScore({
      totalTrips: 20,
      totalDistanceKm: 2000,
      idleMinutes: 100,
      fuelConsumedLiters: 250,
    });
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
    expect(
      calculatePerformanceScore({
        totalTrips: 0,
        totalDistanceKm: 0,
        idleMinutes: 0,
        fuelConsumedLiters: 0,
      })
    ).toBe(0);
  });

  test('rankDrivers sorts descending by score and assigns ranks', () => {
    const ranked = rankDrivers([
      {
        id: '1',
        name: 'Low',
        totalTrips: 2,
        totalDistanceKm: 100,
        totalDurationMinutes: 120,
        idleMinutes: 100,
        fuelConsumedLiters: 50,
      },
      {
        id: '2',
        name: 'High',
        totalTrips: 25,
        totalDistanceKm: 3000,
        totalDurationMinutes: 3000,
        idleMinutes: 50,
        fuelConsumedLiters: 350,
      },
    ]);
    expect(ranked[0].name).toBe('High');
    expect(ranked[0].rank).toBe(1);
    expect(ranked[1].rank).toBe(2);
  });
});
