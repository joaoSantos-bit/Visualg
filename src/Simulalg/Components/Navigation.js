import * as React from 'react';
import '../css/Navigation.css';

const Navigation = ({ algorithms, onAlgorithmChange, onResetBars, running }) => {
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
    <nav aria-label="Controles do visualizador">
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
        {renderedMenuItems}
      </ul>
    </nav>
  );
};

export default Navigation;