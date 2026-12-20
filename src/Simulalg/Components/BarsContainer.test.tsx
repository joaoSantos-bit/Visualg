import React from 'react';
import { render, screen } from '@testing-library/react';
import BarsContainer from './BarsContainer';

const colors = {
  base: '#DBD4D3',
  swapping: '#757780',
  sorted: '#387780'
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

    expect(screen.getByRole('region', { name: 'Visualização das barras' })).toBeTruthy();

    const bars = screen.getAllByRole('img');
    expect(bars).toHaveLength(3);
    expect((bars[0] as HTMLElement).style.backgroundColor).toBe('rgb(117, 119, 128)');
    expect((bars[1] as HTMLElement).style.backgroundColor).toBe('rgb(56, 119, 128)');
  });
});
