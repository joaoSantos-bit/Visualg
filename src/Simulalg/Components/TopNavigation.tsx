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
}

const TopNavigation = ({
    heightFirstContainer,
    statusValue,
    algorithms,
    onAlgorithmChange,
    onResetBars,
    running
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
                />
            </div>
        </header>
    );
};

export default TopNavigation;