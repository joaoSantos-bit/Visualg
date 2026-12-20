import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the visualizer heading and controls', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Visualg' })).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Controles do visualizador' })).toBeTruthy();
  });
});
