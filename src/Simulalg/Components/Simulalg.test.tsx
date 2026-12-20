import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Simulalg from './Simulalg';

describe('Simulalg', () => {
  test('disables algorithm controls when sorting starts and reset remains available', () => {
    jest.useFakeTimers();

    render(<Simulalg />);
    const bubbleSortButton = screen.getByRole('button', { name: 'Bubble Sort' }) as HTMLButtonElement;

    expect(screen.getAllByRole('img')).toHaveLength(70);

    fireEvent.click(bubbleSortButton);

    expect(bubbleSortButton.disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Reset' }) as HTMLButtonElement).disabled).toBe(false);

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test('pauses and resumes an active sorting animation', () => {
    jest.useFakeTimers();

    render(<Simulalg />);

    fireEvent.click(screen.getByRole('button', { name: 'Bubble Sort' }));

    const pauseButton = screen.getByRole('button', { name: 'Pause' });
    fireEvent.click(pauseButton);

    expect(screen.getByRole('button', { name: 'Resume' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Resume' }));

    expect(screen.getByRole('button', { name: 'Pause' })).toBeTruthy();

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test('changes the number of bars with the density control', () => {
    render(<Simulalg />);

    fireEvent.change(screen.getByRole('slider', { name: 'Density' }), {
      target: { value: '50' }
    });

    expect(screen.getAllByRole('img')).toHaveLength(50);
  });

  test('reset restores the bars and controls', () => {
    render(<Simulalg />);

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

    expect(screen.getAllByRole('img')).toHaveLength(70);
  });
});
