import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('axios', () => ({
  create: () => ({
    interceptors: { request: { use: jest.fn() } },
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn()
  })
}));

test('renders the login page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /time to login/i })).toBeInTheDocument();
});
