import React from 'react';
import Navigation from './Navigation';
import '../css/TopNavigation.css';
import { SortingFunction } from '../../Algorithms/Sorting/SortingTypes';

interface TopNavigationProps {
    heightFirstContainer: string;
    algorithms: Record<string, { name: string; run: SortingFunction }>;
    onAlgorithmChange: (key: string) => void;
    onResetBars: () => void;
    running: boolean;
}

const TopNavigation = ({
    heightFirstContainer,
    algorithms,
    onAlgorithmChange,
    onResetBars,
    running
}: TopNavigationProps) => {
    return (
        <header className="mainTopNavigationWrapper" style={{ height: heightFirstContainer }}>
            <h1 className="logo">Visualg</h1>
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