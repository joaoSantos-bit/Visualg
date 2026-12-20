import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Navigation from './Navigation';

const algorithms = {
  bs: { name: 'Bubble Sort', run: jest.fn() },
  qs: { name: 'Quick Sort', run: jest.fn() }
};

describe('Navigation', () => {
  test('calls reset and pause handlers', () => {
    const onResetBars = jest.fn();
    const onTogglePause = jest.fn();

    render(
      <Navigation
        algorithms={algorithms}
        onAlgorithmChange={jest.fn()}
        onResetBars={onResetBars}
        running={true}
        paused={false}
        onTogglePause={onTogglePause}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));

    expect(onResetBars).toHaveBeenCalledTimes(1);
    expect(onTogglePause).toHaveBeenCalledTimes(1);
  });

  test('shows Resume while paused and disables algorithm buttons', () => {
    render(
      <Navigation
        algorithms={algorithms}
        onAlgorithmChange={jest.fn()}
        onResetBars={jest.fn()}
        running={true}
        paused={true}
        onTogglePause={jest.fn()}
      />
    );

    expect(screen.getByRole('button', { name: 'Resume' })).toBeTruthy();
    expect((screen.getByRole('button', { name: 'Bubble Sort' }) as HTMLButtonElement).disabled).toBe(true);
  });
});
