import { Animation, SortingResult } from './SortingTypes';

const MergeSort = (barsValues: number[]): SortingResult => {
    const newBarsValues = [...barsValues];
    const animationStates: Animation[] = [];

    const merge = (start: number, middle: number, end: number): void => {
        const left = newBarsValues.slice(start, middle + 1);
        const right = newBarsValues.slice(middle + 1, end + 1);
        let leftIndex = 0;
        let rightIndex = 0;
        let targetIndex = start;

        while (leftIndex < left.length && rightIndex < right.length) {
            animationStates.push({
                op: 'compare',
                barsIdxs: [start + leftIndex, middle + 1 + rightIndex]
            });

            if (left[leftIndex] <= right[rightIndex]) {
                newBarsValues[targetIndex] = left[leftIndex];
                animationStates.push({ op: 'override', barIdx: targetIndex, value: left[leftIndex] });
                leftIndex++;
            } else {
                newBarsValues[targetIndex] = right[rightIndex];
                animationStates.push({ op: 'override', barIdx: targetIndex, value: right[rightIndex] });
                rightIndex++;
            }
            targetIndex++;
        }

        while (leftIndex < left.length) {
            newBarsValues[targetIndex] = left[leftIndex];
            animationStates.push({ op: 'compare', barsIdxs: [targetIndex, targetIndex] });
            animationStates.push({ op: 'override', barIdx: targetIndex, value: left[leftIndex] });
            leftIndex++;
            targetIndex++;
        }

        while (rightIndex < right.length) {
            newBarsValues[targetIndex] = right[rightIndex];
            animationStates.push({ op: 'compare', barsIdxs: [targetIndex, targetIndex] });
            animationStates.push({ op: 'override', barIdx: targetIndex, value: right[rightIndex] });
            rightIndex++;
            targetIndex++;
        }
    };

    const mergeSort = (start: number, end: number): void => {
        if (start >= end) return;
        const middle = Math.floor((start + end) / 2);
        mergeSort(start, middle);
        mergeSort(middle + 1, end);
        merge(start, middle, end);
    };

    mergeSort(0, newBarsValues.length - 1);
    for (let index = 0; index < newBarsValues.length; index++) {
        animationStates.push({ op: 'sort', barsIdxs: [index] });
    }

    return [animationStates, newBarsValues];
};

export default MergeSort;