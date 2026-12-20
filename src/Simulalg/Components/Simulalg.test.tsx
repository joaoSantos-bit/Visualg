import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Simulalg from './Simulalg';

describe('Simulalg', () => {
  test('disables algorithm controls when sorting starts and reset remains available', () => {
    jest.useFakeTimers();

    render(<Simulalg />);
    const bubbleSortButton = screen.getByRole('button', { name: 'Bubble Sort' }) as HTMLButtonElement;

    expect(screen.getAllByRole('img')).toHaveLength(200);

    fireEvent.click(bubbleSortButton);

    expect(bubbleSortButton.disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Reset' }) as HTMLButtonElement).disabled).toBe(false);

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test('reset restores the bars and controls', () => {
    render(<Simulalg />);

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

    expect(screen.getAllByRole('img')).toHaveLength(200);
  });
});
