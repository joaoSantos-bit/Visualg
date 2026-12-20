import React from 'react';
import Navigation from './Navigation';
import '../css/TopNavigation.css';
import { SortingFunction } from '../../Algorithms/Sorting/SortingTypes';

interface TopNavigationProps {
    heightFirstContainer: string;
    statusValue: string;
    algorithms: Record<string, { name: string; run: SortingFunction }>;
    onAlgorithmChange: (key: string) => void;
    onResetBars: () => void;
    running: boolean;
    paused: boolean;
    onTogglePause: () => void;
    speed: number;
    onSpeedChange: (speed: number) => void;
    density: number;
    onDensityChange: (density: number) => void;
}

const TopNavigation = ({
    heightFirstContainer,
    statusValue,
    algorithms,
    onAlgorithmChange,
    onResetBars,
    running,
    paused,
    onTogglePause,
    speed,
    onSpeedChange,
    density,
    onDensityChange
}: TopNavigationProps) => {
    return (
        <header className="mainTopNavigationWrapper" style={{ height: heightFirstContainer }}>
            <div className="brand-group">
                <h1 className="logo">Visualg</h1>
                <div className="status-group">
                    <span className="status-label">Status</span>
                    <span className="status-value">{statusValue}</span>
                </div>
            </div>
            <div className="wrapperFirstNavBar">
                <Navigation
                    algorithms={algorithms}
                    onAlgorithmChange={onAlgorithmChange}
                    onResetBars={onResetBars}
                    running={running}
                    paused={paused}
                    onTogglePause={onTogglePause}
                />
                <div className="control-stack">
                    <div className="speed-control">
                        <label htmlFor="animation-speed">Speed</label>
                        <input
                            id="animation-speed"
                            type="range"
                            min="1"
                            max="100"
                            value={speed}
                            onChange={event => onSpeedChange(Number(event.target.value))}
                            aria-valuetext={`${speed}%`}
                        />
                        <span>{speed}%</span>
                    </div>
                    <div className="density-control">
                        <label htmlFor="bar-density">Density</label>
                        <input
                            id="bar-density"
                            type="range"
                            min="10"
                            max="70"
                            step="10"
                            value={density}
                            disabled={running}
                            onChange={event => onDensityChange(Number(event.target.value))}
                            aria-valuetext={`${density} bars`}
                        />
                        <span>{density}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default TopNavigation;