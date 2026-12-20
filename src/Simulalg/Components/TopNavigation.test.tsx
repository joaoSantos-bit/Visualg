import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import TopNavigation from './TopNavigation';

const algorithms = {
  bs: { name: 'Bubble Sort', run: jest.fn() },
  qs: { name: 'Quick Sort', run: jest.fn() }
};

describe('TopNavigation', () => {
  test('renders and changes the speed and density controls', () => {
    const onSpeedChange = jest.fn();
    const onDensityChange = jest.fn();

    render(
      <TopNavigation
        heightFirstContainer="100px"
        statusValue="Ready"
        algorithms={algorithms}
        onAlgorithmChange={jest.fn()}
        onResetBars={jest.fn()}
        running={false}
        paused={false}
        onTogglePause={jest.fn()}
        speed={50}
        onSpeedChange={onSpeedChange}
        density={70}
        onDensityChange={onDensityChange}
      />
    );

    expect(screen.getByRole('heading', { name: 'Visualg' })).toBeTruthy();

    fireEvent.change(screen.getByRole('slider', { name: 'Speed' }), {
      target: { value: '80' }
    });
    fireEvent.change(screen.getByRole('slider', { name: 'Density' }), {
      target: { value: '50' }
    });

    expect(onSpeedChange).toHaveBeenCalledWith(80);
    expect(onDensityChange).toHaveBeenCalledWith(50);
  });

  test('shows resume while paused and calls the pause handler', () => {
    const onTogglePause = jest.fn();

    render(
      <TopNavigation
        heightFirstContainer="100px"
        statusValue="Paused Bubble Sort"
        algorithms={algorithms}
        onAlgorithmChange={jest.fn()}
        onResetBars={jest.fn()}
        running={true}
        paused={true}
        onTogglePause={onTogglePause}
        speed={50}
        onSpeedChange={jest.fn()}
        density={70}
        onDensityChange={jest.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Resume' }));
    expect(onTogglePause).toHaveBeenCalledTimes(1);
  });
});
