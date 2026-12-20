import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import TopNavigation from './TopNavigation';

const algorithms = {
  bs: { name: 'Bubble Sort', run: jest.fn() },
  qs: { name: 'Quick Sort', run: jest.fn() }
};

describe('TopNavigation', () => {
  test('renders the title, navigation controls, and speed control', () => {
    const onSpeedChange = jest.fn();

    render(
      <TopNavigation
        heightFirstContainer="100px"
        statusValue="Ready"
        algorithms={algorithms}
        onAlgorithmChange={jest.fn()}
        onResetBars={jest.fn()}
        running={false}
        speed={50}
        onSpeedChange={onSpeedChange}
      />
    );

    expect(screen.getByRole('heading', { name: 'Visualg' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Bubble Sort' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Quick Sort' })).toBeTruthy();

    const speedSlider = screen.getByRole('slider', { name: 'Speed' });
    fireEvent.change(speedSlider, { target: { value: '80' } });

    expect(onSpeedChange).toHaveBeenCalledWith(80);
  });
});
