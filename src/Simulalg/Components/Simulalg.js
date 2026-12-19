import React, { useEffect, useState } from 'react';

import { generateBarsValues, generateSortedStatusBarsArray } from '../../Helpers';

import BubbleSort from '../../Algorithms/Sorting/BubbleSort';
import MergeSort from '../../Algorithms/Sorting/MergeSort';
import InsertionSort from '../../Algorithms/Sorting/InsertionSort';
import QuickSort from '../../Algorithms/Sorting/QuickSort';
import HeapSort from '../../Algorithms/Sorting/HeapSort';

import BarsContainer from './BarsContainer';
import TopNavigation from './TopNavigation';

const animationDelay = 5;
const amountOfBars = 200;
const maxValue = 150;
const minValue = 5;

const colors = {
    base: '#DBD4D3',
    swapping: '#757780',
    sorted: '#387780'
};

const heightFirstContainer = '100px';
const heightContainer = `calc(98vh - ${heightFirstContainer}`;

const algorithms = {
    'bs': { name: 'Bubble Sort', run: barsValues => BubbleSort(barsValues) },
    'is': { name: 'Insertion Sort', run: barsValues => InsertionSort(barsValues) },
    'qs': { name: 'Quick Sort', run: barsValues => QuickSort(barsValues) },
    'hs': { name: 'Heap Sort', run: barsValues => HeapSort(barsValues) },
    'ms': { name: 'Merge Sort', run: barsValues => MergeSort(barsValues) }
};

const Simulalg = () => {
    const [barsValues, setBarsValues] = useState(() =>
        generateBarsValues(maxValue, minValue, amountOfBars)
    );
    const [sortedStatusBars, setSortedStatusBars] = useState(() =>
        generateSortedStatusBarsArray(amountOfBars)
    );
    const [comparedBars, setComparedBars] = useState([]);
    const [animations, setAnimations] = useState([]);
    const [animationIndex, setAnimationIndex] = useState(0);
    const [running, setRunning] = useState(false);

    const resetBars = () => {
        setRunning(false);
        setAnimations([]);
        setAnimationIndex(0);
        setComparedBars([]);
        setBarsValues(generateBarsValues(maxValue, minValue, amountOfBars));
        setSortedStatusBars(generateSortedStatusBarsArray(amountOfBars));
    };

    const runAlgorithm = algorithmKey => {
        if (running || !algorithms[algorithmKey]) return;

        const [nextAnimations] = algorithms[algorithmKey].run(barsValues);
        setSortedStatusBars(generateSortedStatusBarsArray(amountOfBars));
        setComparedBars([]);
        setAnimations(nextAnimations);
        setAnimationIndex(0);
        setRunning(true);
    };

    useEffect(() => {
        if (!running) return undefined;

        if (animationIndex >= animations.length) {
            setRunning(false);
            setComparedBars([]);
            setSortedStatusBars(generateSortedStatusBarsArray(amountOfBars).fill(true));
            return undefined;
        }

        const timer = window.setTimeout(() => {
            const animation = animations[animationIndex];

            if (animation.op === 'compare') {
                setComparedBars(animation.barsIdxs);
            } else {
                setComparedBars([]);
            }

            if (animation.op === 'swap') {
                setBarsValues(currentValues => {
                    const nextValues = [...currentValues];
                    const [firstIndex, secondIndex] = animation.barsIdxs;
                    const temporary = nextValues[firstIndex];
                    nextValues[firstIndex] = nextValues[secondIndex];
                    nextValues[secondIndex] = temporary;
                    return nextValues;
                });
            }

            if (animation.op === 'override') {
                setBarsValues(currentValues => {
                    const nextValues = [...currentValues];
                    nextValues[animation.barIdx] = animation.value;
                    return nextValues;
                });
            }

            if (animation.op === 'sort') {
                setSortedStatusBars(currentStatus => {
                    const nextStatus = [...currentStatus];
                    animation.barsIdxs.forEach(index => {
                        nextStatus[index] = true;
                    });
                    return nextStatus;
                });
            }

            if (animationIndex + 1 >= animations.length) {
                setRunning(false);
                setSortedStatusBars(generateSortedStatusBarsArray(amountOfBars).fill(true));
                setComparedBars([]);
                setAnimations([]);
                setAnimationIndex(0);
            } else {
                setAnimationIndex(currentIndex => currentIndex + 1);
            }
        }, animationDelay);

        return () => window.clearTimeout(timer);
    }, [running, animations, animationIndex]);

    return (
        <div className='App'>
            <TopNavigation
                heightFirstContainer={heightFirstContainer}
                algorithms={algorithms}
                onAlgorithmChange={runAlgorithm}
                onResetBars={resetBars}
                running={running}
            />
            <BarsContainer
                heightContainer={heightContainer}
                barsValues={barsValues}
                sortedStatusBars={sortedStatusBars}
                comparedBars={comparedBars}
                maxValue={maxValue}
                colors={colors}
            />
        </div>
    );
};

export default Simulalg;