import { generateBarsValues, generateSortedStatusBarsArray } from './Helpers';

describe('helpers', () => {
  test('generateBarsValues creates unique values inside the requested range', () => {
    const values = generateBarsValues(99, 5, 70);

    expect(values).toHaveLength(70);
    expect(new Set(values).size).toBe(70);
    values.forEach(value => {
      expect(value).toBeGreaterThanOrEqual(5);
      expect(value).toBeLessThanOrEqual(99);
    });
  });

  test('generateBarsValues limits impossible requests to the available range', () => {
    const values = generateBarsValues(10, 5, 100);

    expect(values).toHaveLength(6);
    expect(new Set(values).size).toBe(6);
  });

  test('generateSortedStatusBarsArray creates false values', () => {
    const statuses = generateSortedStatusBarsArray(25);

    expect(statuses).toHaveLength(25);
    expect(statuses.every(status => status === false)).toBe(true);
  });

  test('generates empty arrays for zero lengths', () => {
    expect(generateBarsValues(99, 5, 0)).toEqual([]);
    expect(generateSortedStatusBarsArray(0)).toEqual([]);
  });
});
