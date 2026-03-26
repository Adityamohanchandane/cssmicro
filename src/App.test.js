import { render, screen } from '@testing-library/react';
import App from './App';

test('renders gallery title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Gallery – Grid Layout/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders gallery images', () => {
  render(<App />);
  const images = screen.getAllByRole('img');
  expect(images.length).toBe(6);
});
