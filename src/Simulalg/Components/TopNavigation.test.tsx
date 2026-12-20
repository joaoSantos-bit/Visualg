import React from 'react';
import { render, screen } from '@testing-library/react';
import TopNavigation from './TopNavigation';

const algorithms = {
  bs: { name: 'Bubble Sort', run: jest.fn() },
  qs: { name: 'Quick Sort', run: jest.fn() }
};

describe('TopNavigation', () => {
  test('renders the title and navigation controls', () => {
    render(
      <TopNavigation
        heightFirstContainer="100px"
        statusValue="Ready"
        algorithms={algorithms}
        onAlgorithmChange={jest.fn()}
        onResetBars={jest.fn()}
        running={false}
      />
    );

    expect(screen.getByRole('heading', { name: 'Visualg' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Bubble Sort' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Quick Sort' })).toBeTruthy();
  });
});
