import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('toggles the profile card', async () => {
  render(<App />);

  const toggleButton = screen.getByRole('button', { name: /show profile/i });
  expect(screen.queryByText(/Ada Lovelace/i)).not.toBeInTheDocument();

  await userEvent.click(toggleButton);

  expect(screen.getByText(/Ada Lovelace/i)).toBeInTheDocument();
  expect(screen.getByText(/Computer Science Pioneer/i)).toBeInTheDocument();
});
