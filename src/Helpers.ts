const generateBarsValues = (max: number, min: number, amount: number): number[] => {
    const values: number[] = [];

    for (let i = 0; i < amount; i++) {
        values.push(Math.floor(Math.random() * (max - min) + min));
    }

    return values;
};

const generateSortedStatusBarsArray = (size: number): boolean[] => {
    const arr: boolean[] = [];

    for (let i = 0; i < size; i++) arr.push(false);

    return arr;
};

export { generateBarsValues, generateSortedStatusBarsArray };