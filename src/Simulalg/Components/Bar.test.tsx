import React from 'react';
import { render, screen } from '@testing-library/react';
import Bar from './Bar';

describe('Bar', () => {
  test('renders with the provided visual properties', () => {
    render(<Bar id={3} height="50%" width="10%" color="#123456" />);

    const bar = screen.getByRole('img', { name: 'Bar 3' }) as HTMLElement;

    expect(bar.className).toBe('bar');
    expect(bar.style.height).toBe('50%');
    expect(bar.style.width).toBe('10%');
    expect(bar.style.backgroundColor).toBe('rgb(18, 52, 86)');
  });
});
