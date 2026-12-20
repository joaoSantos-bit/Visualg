import BubbleSort from './BubbleSort';
import InsertionSort from './InsertionSort';
import QuickSort from './QuickSort';
import HeapSort from './HeapSort';
import MergeSort from './MergeSort';
import { SortingFunction } from './SortingTypes';

const algorithms: Array<[string, SortingFunction]> = [
  ['Bubble Sort', BubbleSort],
  ['Insertion Sort', InsertionSort],
  ['Quick Sort', QuickSort],
  ['Heap Sort', HeapSort],
  ['Merge Sort', MergeSort]
];

describe.each(algorithms)('%s', (_name: string, algorithm: SortingFunction) => {
  test('sorts positive, negative, duplicate, and empty values', () => {
    const cases = [
      [],
      [9],
      [1, 2, 3, 4, 5],
      [5, 4, 3, 2, 1],
      [9, 3, 7, 1, 5, 2, 8, 4, 6],
      [4, -2, 4, 0, -5, 4]
    ];

    cases.forEach(original => {
      const originalCopy = [...original];
      const [animations, sorted] = algorithm(original);

      expect(sorted).toEqual([...original].sort((a, b) => a - b));
      expect(original).toEqual(originalCopy);
      expect(Array.isArray(animations)).toBe(true);

      const barIndices = animations.flatMap(animation =>
        'barsIdxs' in animation ? animation.barsIdxs : []
      );
      const overrideIndices = animations
        .filter(animation => animation.op === 'override')
        .map(animation => 'barIdx' in animation ? animation.barIdx : -1)
        .filter(index => index >= 0);

      barIndices.forEach(index => {
        expect(index).toBeGreaterThanOrEqual(0);
        expect(index).toBeLessThan(original.length);
      });

      overrideIndices.forEach(index => {
        expect(index).toBeGreaterThanOrEqual(0);
        expect(index).toBeLessThan(original.length);
      });
    });
  });

  test('handles a larger input and valid animation operations', () => {
    const original = Array.from({ length: 50 }, (_, index) => (index * 17) % 23);
    const [animations, sorted] = algorithm(original);

    expect(sorted).toEqual([...original].sort((a, b) => a - b));

    const validOperations = animations.every(animation =>
      ['compare', 'swap', 'sort', 'override'].includes(animation.op)
    );
    const validBarAnimations = animations
      .filter(animation => 'barsIdxs' in animation)
      .every(animation => 'barsIdxs' in animation && animation.barsIdxs.length > 0);
    const overrideAnimations = animations.filter(animation => animation.op === 'override');
    const validOverrides = overrideAnimations.every(animation =>
      'barIdx' in animation
      && 'value' in animation
      && Number.isFinite(animation.value)
      && animation.barIdx >= 0
      && animation.barIdx < original.length
    );

    expect(validOperations).toBe(true);
    expect(validBarAnimations).toBe(true);
    expect(validOverrides).toBe(true);
  });
});
