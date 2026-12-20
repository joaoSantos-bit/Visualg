import { generateBarsValues, generateSortedStatusBarsArray } from './Helpers';

describe('helpers', () => {
  test('generateBarsValues creates the requested number of values inside the range', () => {
    const values = generateBarsValues(10, 5, 100);

    expect(values).toHaveLength(100);
    values.forEach(value => {
      expect(value).toBeGreaterThanOrEqual(5);
      expect(value).toBeLessThan(10);
    });
  });

  test('generateSortedStatusBarsArray creates false values', () => {
    const statuses = generateSortedStatusBarsArray(25);

    expect(statuses).toHaveLength(25);
    expect(statuses.every(status => status === false)).toBe(true);
  });

  test('generates empty arrays for zero lengths', () => {
    expect(generateBarsValues(10, 5, 0)).toEqual([]);
    expect(generateSortedStatusBarsArray(0)).toEqual([]);
  });
});
