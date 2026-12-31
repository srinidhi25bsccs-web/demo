import {
  calculateFuelEfficiency,
  getFuelLevelColor,
  isLowFuel,
  LOW_FUEL_THRESHOLD,
} from '../fuelMonitoring';

describe('fuelMonitoring utilities', () => {
  test('calculateFuelEfficiency computes km per unit', () => {
    expect(calculateFuelEfficiency(300, 50)).toBe('6.0');
    expect(calculateFuelEfficiency(100, 0)).toBe('0.0');
  });

  test('isLowFuel flags levels at or below threshold', () => {
    expect(isLowFuel(LOW_FUEL_THRESHOLD)).toBe(true);
    expect(isLowFuel(10)).toBe(true);
    expect(isLowFuel(21)).toBe(false);
  });

  test('getFuelLevelColor returns appropriate status color', () => {
    const colors = { danger: 'red', warning: 'amber', success: 'green' };
    expect(getFuelLevelColor(15, colors)).toBe('red');
    expect(getFuelLevelColor(35, colors)).toBe('amber');
    expect(getFuelLevelColor(75, colors)).toBe('green');
  });
});
