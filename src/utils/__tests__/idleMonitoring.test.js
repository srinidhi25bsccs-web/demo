import {
  calculateStationaryDuration,
  EXCESSIVE_IDLE_MINUTES,
  formatIdleHours,
  getIdleVehicleStatus,
  isExcessiveIdle,
} from '../idleMonitoring';

describe('idleMonitoring utilities', () => {
  test('calculateStationaryDuration computes minutes', () => {
    const now = 1_000_000;
    expect(calculateStationaryDuration(now - 15 * 60000, now)).toBe(15);
    expect(calculateStationaryDuration(now + 1000, now)).toBe(0);
  });

  test('formatIdleHours formats minutes and hours', () => {
    expect(formatIdleHours(0)).toBe('0m');
    expect(formatIdleHours(45)).toBe('45m');
    expect(formatIdleHours(90)).toBe('1h 30m');
    expect(formatIdleHours(120)).toBe('2h');
  });

  test('isExcessiveIdle and getIdleVehicleStatus', () => {
    expect(isExcessiveIdle(EXCESSIVE_IDLE_MINUTES)).toBe(true);
    expect(isExcessiveIdle(10)).toBe(false);
    expect(getIdleVehicleStatus(50, 0)).toBe('Moving');
    expect(getIdleVehicleStatus(0, 15)).toBe('Idle');
    expect(getIdleVehicleStatus(0, 35)).toBe('Excessive Idle');
  });
});
