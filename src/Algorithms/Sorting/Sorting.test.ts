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
  test('sorts values and returns valid animation indices', () => {
    const original = [9, 3, 7, 1, 5, 2, 8, 4, 6];
    const [animations, sorted] = algorithm(original);

    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(original).toEqual([9, 3, 7, 1, 5, 2, 8, 4, 6]);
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
