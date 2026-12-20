const generateBarsValues = (max: number, min: number, amount: number): number[] => {
    const rangeSize = max - min + 1;
    const availableAmount = Math.min(Math.max(amount, 0), rangeSize);
    const values = Array.from({ length: rangeSize }, (_, index) => min + index);

    for (let i = values.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        const temporary = values[i];
        values[i] = values[randomIndex];
        values[randomIndex] = temporary;
    }

    return values.slice(0, availableAmount);
};

const generateSortedStatusBarsArray = (size: number): boolean[] => {
    const arr: boolean[] = [];

    for (let i = 0; i < size; i++) arr.push(false);

    return arr;
};

export { generateBarsValues, generateSortedStatusBarsArray };