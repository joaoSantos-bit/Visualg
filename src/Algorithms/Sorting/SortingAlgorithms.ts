import BubbleSort from './BubbleSort';
import HeapSort from './HeapSort';
import InsertionSort from './InsertionSort';
import MergeSort from './MergeSort';
import QuickSort from './QuickSort';
import { SortingFunction } from './SortingTypes';

interface SortingAlgorithm {
  name: string;
  run: SortingFunction;
}

const sortingAlgorithms: Record<string, SortingAlgorithm> = {
  bs: { name: 'Bubble Sort', run: BubbleSort },
  is: { name: 'Insertion Sort', run: InsertionSort },
  qs: { name: 'Quick Sort', run: QuickSort },
  hs: { name: 'Heap Sort', run: HeapSort },
  ms: { name: 'Merge Sort', run: MergeSort }
};

export default sortingAlgorithms;
