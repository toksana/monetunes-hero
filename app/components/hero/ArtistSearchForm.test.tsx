import { faker } from '@faker-js/faker';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { HERO } from '~/content/home';

import { ArtistSearchForm } from './ArtistSearchForm';

const copy = HERO.search;
const DELAY_MS = 5000;

const setup = () => {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) });
  render(<ArtistSearchForm copy={copy} submitDelayMs={DELAY_MS} />);
  return {
    user,
    input: screen.getByRole('textbox', { name: copy.label }),
    button: screen.getByRole('button', { name: copy.submit }),
  };
};

describe('ArtistSearchForm', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('is a labelled search landmark', () => {
    // Arrange & Act
    setup();

    // Assert
    expect(screen.getByRole('search')).toContainElement(screen.getByRole('textbox'));
  });

  it('keeps focus on the field and explains the problem on an empty submit', async () => {
    // Arrange
    const { user, input, button } = setup();

    // Act
    await user.click(button);

    // Assert
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription(copy.errors.empty);
  });

  it('recognises a Spotify artist link without changing the button label', async () => {
    // Arrange
    const { user, input, button } = setup();

    // Act
    await user.type(input, `https://open.spotify.com/artist/${faker.string.alphanumeric(22)}`);

    // Assert
    expect(input).toHaveAccessibleDescription(copy.artistDetected);
    expect(button).toHaveTextContent(copy.submit);
  });

  it('shows progress, then an honest confirmation, without sending anything', async () => {
    // Arrange
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const { user, input, button } = setup();
    await user.type(input, faker.music.artist());

    // Act
    await user.click(button);

    // Assert
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent(copy.submitting);

    act(() => {
      vi.advanceTimersByTime(DELAY_MS);
    });

    expect(button).toBeEnabled();
    expect(input).toHaveAccessibleDescription(copy.submitted);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
