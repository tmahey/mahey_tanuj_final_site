import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio owner name and navigation links', () => {
  render(<App />);
  expect(screen.getAllByText(/Tanuj Mahey/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /Work/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Skills/i })).toBeInTheDocument();
});
