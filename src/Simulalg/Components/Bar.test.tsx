import React from 'react';
import { render, screen } from '@testing-library/react';
import Bar from './Bar';

describe('Bar', () => {
  test('renders with the provided visual properties and value', () => {
    render(
      <Bar id={3} value={42} showLabel={true} height="50%" width="10%" color="#123456" />
    );

    const bar = screen.getByRole('img', { name: 'Bar 3: 42' }) as HTMLElement;

    expect(bar.className).toBe('bar');
    expect(bar.style.height).toBe('50%');
    expect(bar.style.width).toBe('10%');
    expect(bar.style.backgroundColor).toBe('rgb(18, 52, 86)');
    expect(screen.getByText('42')).toBeTruthy();
  });
});
