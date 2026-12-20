import React, { useEffect, useState } from 'react';

import { generateBarsValues, generateSortedStatusBarsArray } from '../../Helpers';
import sortingAlgorithms from '../../Algorithms/Sorting/SortingAlgorithms';
import VISUALG_CONFIG from '../../VisualgConfig';

import BarsContainer from './BarsContainer';
import TopNavigation from './TopNavigation';

const {
    animationDelay,
    amountOfBars,
    maxValue,
    minValue,
    heightFirstContainer,
    colors
} = VISUALG_CONFIG;

const heightContainer = `calc(98vh - ${heightFirstContainer})`;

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
        if (running || !sortingAlgorithms[algorithmKey]) return;

        const [nextAnimations] = sortingAlgorithms[algorithmKey].run(barsValues);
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
                algorithms={sortingAlgorithms}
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