import BubbleSort from './BubbleSort';
import InsertionSort from './InsertionSort';
import QuickSort from './QuickSort';
import HeapSort from './HeapSort';
import MergeSort from './MergeSort';

const algorithms = [
  ['Bubble Sort', BubbleSort],
  ['Insertion Sort', InsertionSort],
  ['Quick Sort', QuickSort],
  ['Heap Sort', HeapSort],
  ['Merge Sort', MergeSort]
];

describe.each(algorithms)('%s', (_name, algorithm) => {
  test('sorts values and returns valid animation indices', () => {
    const original = [9, 3, 7, 1, 5, 2, 8, 4, 6];
    const [animations, sorted] = algorithm(original);

    expect(sorted).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(original).toEqual([9, 3, 7, 1, 5, 2, 8, 4, 6]);
    expect(Array.isArray(animations)).toBe(true);

    animations.forEach(animation => {
      if (animation.barsIdxs) {
        animation.barsIdxs.forEach(index => {
          expect(index).toBeGreaterThanOrEqual(0);
          expect(index).toBeLessThan(original.length);
        });
      }
      if (animation.op === 'override') {
        expect(animation.barIdx).toBeGreaterThanOrEqual(0);
        expect(animation.barIdx).toBeLessThan(original.length);
      }
    });
  });
});
