import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Navigation from './Navigation';

const algorithms = {
  bs: { name: 'Bubble Sort', run: jest.fn() },
  qs: { name: 'Quick Sort', run: jest.fn() }
};

describe('Navigation', () => {
  test('calls the selected algorithm and reset handlers', () => {
    const onAlgorithmChange = jest.fn();
    const onResetBars = jest.fn();

    render(
      <Navigation
        algorithms={algorithms}
        onAlgorithmChange={onAlgorithmChange}
        onResetBars={onResetBars}
        running={false}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Bubble Sort' }));
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

    expect(onAlgorithmChange).toHaveBeenCalledWith('bs');
    expect(onResetBars).toHaveBeenCalledTimes(1);
  });

  test('disables algorithm buttons while running', () => {
    render(
      <Navigation
        algorithms={algorithms}
        onAlgorithmChange={jest.fn()}
        onResetBars={jest.fn()}
        running={true}
      />
    );

    expect((screen.getByRole('button', { name: 'Bubble Sort'}) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Quick Sort'}) as HTMLButtonElement).disabled).toBe(true);
  });
});
