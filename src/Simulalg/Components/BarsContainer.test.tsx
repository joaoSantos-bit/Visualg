import React from 'react';
import { render, screen } from '@testing-library/react';
import BarsContainer from './BarsContainer';

const colors = {
  base: '#9FA792',
  swapping: '#DFAD43',
  sorted: '#355B4A'
};

describe('BarsContainer', () => {
  test('renders every bar and applies comparison and sorted states', () => {
    render(
      <BarsContainer
        heightContainer="500px"
        barsValues={[10, 20, 30]}
        sortedStatusBars={[false, true, false]}
        comparedBars={[0]}
        maxValue={30}
        colors={colors}
      />
    );

    expect(screen.getByRole('region', { name: 'Sorting bars visualization' })).toBeTruthy();

    const bars = screen.getAllByRole('img');
    expect(bars).toHaveLength(3);
    expect((bars[0] as HTMLElement).style.backgroundColor).toBe('rgb(223, 173, 67)');
    expect((bars[1] as HTMLElement).style.backgroundColor).toBe('rgb(53, 91, 74)');
    expect(screen.getByText('10')).toBeTruthy();
    expect(screen.getByText('20')).toBeTruthy();
    expect(screen.getByText('30')).toBeTruthy();
  });
});
