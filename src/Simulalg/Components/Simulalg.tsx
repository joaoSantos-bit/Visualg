import React, { useEffect, useState } from 'react';

import { generateBarsValues, generateSortedStatusBarsArray } from '../../Helpers';
import sortingAlgorithms from '../../Algorithms/Sorting/SortingAlgorithms';
import VISUALG_CONFIG from '../../VisualgConfig';
import { Animation } from '../../Algorithms/Sorting/SortingTypes';

import BarsContainer from './BarsContainer';
import TopNavigation from './TopNavigation';

const {
    defaultSpeed,
    defaultDensity,
    minDensity,
    maxDensity,
    amountOfBars,
    maxValue,
    minValue,
    heightFirstContainer,
    colors
} = VISUALG_CONFIG;

const heightContainer = `calc(98vh - ${heightFirstContainer})`;

const Simulalg = () => {
    const [barCount, setBarCount] = useState<number>(amountOfBars || defaultDensity);
    const [barsValues, setBarsValues] = useState<number[]>(() =>
        generateBarsValues(maxValue, minValue, barCount)
    );
    const [sortedStatusBars, setSortedStatusBars] = useState<boolean[]>(() =>
        generateSortedStatusBarsArray(barCount)
    );
    const [comparedBars, setComparedBars] = useState<number[]>([]);
    const [animations, setAnimations] = useState<Animation[]>([]);
    const [animationIndex, setAnimationIndex] = useState<number>(0);
    const [running, setRunning] = useState<boolean>(false);
    const [paused, setPaused] = useState<boolean>(false);
    const [selectedAlgorithm, setSelectedAlgorithm] = useState<string | null>(null);
    const [speed, setSpeed] = useState<number>(defaultSpeed);
    const animationDelay = 101 - speed;

    const resetBars = (): void => {
        setRunning(false);
        setPaused(false);
        setSelectedAlgorithm(null);
        setAnimations([]);
        setAnimationIndex(0);
        setComparedBars([]);
        setBarsValues(generateBarsValues(maxValue, minValue, barCount));
        setSortedStatusBars(generateSortedStatusBarsArray(barCount));
    };

    const changeDensity = (density: number): void => {
        if (running) return;

        const nextDensity = Math.min(maxDensity, Math.max(minDensity, density));
        setRunning(false);
        setPaused(false);
        setSelectedAlgorithm(null);
        setAnimations([]);
        setAnimationIndex(0);
        setComparedBars([]);
        setBarCount(nextDensity);
        setBarsValues(generateBarsValues(maxValue, minValue, nextDensity));
        setSortedStatusBars(generateSortedStatusBarsArray(nextDensity));
    };

    const runAlgorithm = (algorithmKey: string): void => {
        if (running || !sortingAlgorithms[algorithmKey]) return;

        const [nextAnimations] = sortingAlgorithms[algorithmKey].run(barsValues);
        setSortedStatusBars(generateSortedStatusBarsArray(barCount));
        setComparedBars([]);
        setAnimations(nextAnimations);
        setAnimationIndex(0);
        setRunning(true);
        setPaused(false);
        setSelectedAlgorithm(sortingAlgorithms[algorithmKey].name);
    };

    const togglePause = (): void => {
        if (running) setPaused(currentPaused => !currentPaused);
    };

    useEffect(() => {
        if (!running || paused) return undefined;

        if (animationIndex >= animations.length) {
            setRunning(false);
            setPaused(false);
            setComparedBars([]);
            setSortedStatusBars(generateSortedStatusBarsArray(barCount).fill(true));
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
                setBarsValues((currentValues: number[]) => {
                    const nextValues = [...currentValues];
                    const [firstIndex, secondIndex] = animation.barsIdxs;
                    const temporary = nextValues[firstIndex];
                    nextValues[firstIndex] = nextValues[secondIndex];
                    nextValues[secondIndex] = temporary;
                    return nextValues;
                });
            }

            if (animation.op === 'override') {
                setBarsValues((currentValues: number[]) => {
                    const nextValues = [...currentValues];
                    nextValues[animation.barIdx] = animation.value;
                    return nextValues;
                });
            }

            if (animation.op === 'sort') {
                setSortedStatusBars((currentStatus: boolean[]) => {
                    const nextStatus = [...currentStatus];
                    animation.barsIdxs.forEach(index => {
                        nextStatus[index] = true;
                    });
                    return nextStatus;
                });
            }

            if (animationIndex + 1 >= animations.length) {
                setRunning(false);
                setPaused(false);
                setSortedStatusBars(generateSortedStatusBarsArray(barCount).fill(true));
                setComparedBars([]);
                setAnimations([]);
                setAnimationIndex(0);
            } else {
                setAnimationIndex((currentIndex: number) => currentIndex + 1);
            }
        }, animationDelay);

        return () => window.clearTimeout(timer);
    }, [running, paused, animations, animationIndex, animationDelay, barCount]);

    const statusValue = running
        ? paused
            ? `Paused ${selectedAlgorithm ?? ''}`
            : `Running ${selectedAlgorithm ?? ''}`
        : selectedAlgorithm
            ? `${selectedAlgorithm} complete`
            : 'Ready';

    return (
        <div className="App">
            <TopNavigation
                heightFirstContainer={heightFirstContainer}
                statusValue={statusValue}
                algorithms={sortingAlgorithms}
                onAlgorithmChange={runAlgorithm}
                onResetBars={resetBars}
                running={running}
                paused={paused}
                onTogglePause={togglePause}
                speed={speed}
                onSpeedChange={setSpeed}
                density={barCount}
                onDensityChange={changeDensity}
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