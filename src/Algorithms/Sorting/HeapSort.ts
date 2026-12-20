import { Animation, SortingResult } from './SortingTypes';

const HeapSort = (barsValues: number[]): SortingResult => {
    const newBarsValues = [...barsValues];
    const animationStates: Animation[] = [];

    const buildHeap = (length: number, rootIndex: number): void => {
        let largest = rootIndex;
        const left = 2 * rootIndex + 1;
        const right = 2 * rootIndex + 2;

        if (left < length) {
            animationStates.push({ op: 'compare', barsIdxs: [left, largest] });
            if (newBarsValues[left] > newBarsValues[largest]) largest = left;
        }

        if (right < length) {
            animationStates.push({ op: 'compare', barsIdxs: [right, largest] });
            if (newBarsValues[right] > newBarsValues[largest]) largest = right;
        }

        if (largest !== rootIndex) {
            const temporary = newBarsValues[rootIndex];
            newBarsValues[rootIndex] = newBarsValues[largest];
            newBarsValues[largest] = temporary;
            animationStates.push({ op: 'swap', barsIdxs: [rootIndex, largest] });
            buildHeap(length, largest);
        }
    };

    for (let i = Math.floor(newBarsValues.length / 2) - 1; i >= 0; i--) {
        buildHeap(newBarsValues.length, i);
    }

    for (let i = newBarsValues.length - 1; i > 0; i--) {
        const temporary = newBarsValues[0];
        newBarsValues[0] = newBarsValues[i];
        newBarsValues[i] = temporary;
        animationStates.push({ op: 'swap', barsIdxs: [0, i] });
        animationStates.push({ op: 'sort', barsIdxs: [i] });
        buildHeap(i, 0);
    }

    if (newBarsValues.length > 0) {
        animationStates.push({ op: 'sort', barsIdxs: [0] });
    }
    return [animationStates, newBarsValues];
};

export default HeapSort;