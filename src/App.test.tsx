import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders main navigation with Home link', () => {
  render(<App />);
  const homeLink = screen.getByRole('link', { name: /home/i });
  expect(homeLink).toBeInTheDocument();
});
