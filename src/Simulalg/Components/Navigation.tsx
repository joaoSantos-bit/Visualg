import * as React from 'react';
import '../css/Navigation.css';
import { SortingFunction } from '../../Algorithms/Sorting/SortingTypes';

interface NavigationProps {
  algorithms: Record<string, { name: string; run: SortingFunction }>;
  onAlgorithmChange: (key: string) => void;
  onResetBars: () => void;
  running: boolean;
  paused: boolean;
  onTogglePause: () => void;
}

const Navigation = ({
  algorithms,
  onAlgorithmChange,
  onResetBars,
  running,
  paused,
  onTogglePause
}: NavigationProps) => {
  const renderedMenuItems = Object.entries(algorithms).map(([key, algorithm]) => (
    <li key={key}>
      <button
        type="button"
        className="itemList"
        onClick={() => onAlgorithmChange(key)}
        disabled={running}
        aria-busy={running}
      >
        {algorithm.name}
      </button>
    </li>
 ));

  return (
    <nav aria-label="Visualizer controls">
      <ul className="navigationList">
        <li>
          <button
            type="button"
            className="itemList reset-btn"
            onClick={onResetBars}
          >
            Reset
          </button>
        </li>
        <li>
          <button
            type="button"
            className="itemList pause-btn"
            onClick={onTogglePause}
            disabled={!running}
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
        </li>
        {renderedMenuItems}
      </ul>
    </nav>
  );
};

export default Navigation;