const QuickSort = barsValues => {
    const newBarsValues = [...barsValues];
    const animationStates = [];

    const partition = (low, high) => {
        const pivot = newBarsValues[high];

        for (let i = low; i < high; i++) {
            animationStates.push({ op: 'compare', barsIdxs: [i, high] });

            if (newBarsValues[i] < pivot) {
                const lowValue = newBarsValues[low];
                newBarsValues[low] = newBarsValues[i];
                newBarsValues[i] = lowValue;

                if (low !== i) {
                    animationStates.push({ op: 'swap', barsIdxs: [low, i] });
                }
                low++;
            }
        }

        const pivotValue = newBarsValues[low];
        newBarsValues[low] = newBarsValues[high];
        newBarsValues[high] = pivotValue;

        if (low !== high) {
            animationStates.push({ op: 'swap', barsIdxs: [low, high] });
        }

        animationStates.push({ op: 'sort', barsIdxs: [low] });
        return low;
    };

    const quickSort = (low, high) => {
        if (low >= high) {
            if (low >= 0 && low < newBarsValues.length) {
                animationStates.push({ op: 'sort', barsIdxs: [low] });
            }
            return;
        }

        const pivotIndex = partition(low, high);
        quickSort(low, pivotIndex - 1);
        quickSort(pivotIndex + 1, high);
    };

    quickSort(0, newBarsValues.length - 1);
    return [animationStates, newBarsValues];
};

export default QuickSort;