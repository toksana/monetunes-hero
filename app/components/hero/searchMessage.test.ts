import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { HERO } from '~/content/home';
import { parseArtistQuery } from '~/lib/artistQuery';

import { searchMessage, submitLabel } from './searchMessage';
import { INITIAL_SEARCH_STATE, type SearchState } from './searchState';

const copy = HERO.search;
const state = (overrides: Partial<SearchState>): SearchState => ({
  ...INITIAL_SEARCH_STATE,
  ...overrides,
});

describe('searchMessage', () => {
  it('says nothing for an idle artist name', () => {
    // Arrange
    const value = faker.music.artist();

    // Act
    const message = searchMessage(state({ value }), parseArtistQuery(value), copy);

    // Assert
    expect(message).toBeNull();
  });

  it('confirms a recognised Spotify artist link while typing', () => {
    // Arrange
    const value = `https://open.spotify.com/artist/${faker.string.alphanumeric(22)}`;

    // Act
    const message = searchMessage(state({ value }), parseArtistQuery(value), copy);

    // Assert
    expect(message).toEqual({ tone: 'info', text: copy.artistDetected });
  });

  it('explains an empty submit', () => {
    // Arrange & Act
    const message = searchMessage(
      state({ status: 'invalid', error: 'empty' }),
      parseArtistQuery(''),
      copy,
    );

    // Assert
    expect(message).toEqual({ tone: 'error', text: copy.errors.empty });
  });

  it('names the kind of Spotify link that is not an artist', () => {
    // Arrange
    const value = `https://open.spotify.com/album/${faker.string.alphanumeric(22)}`;

    // Act
    const message = searchMessage(
      state({ value, status: 'invalid', error: 'not-an-artist' }),
      parseArtistQuery(value),
      copy,
    );

    // Assert
    expect(message).toEqual({ tone: 'error', text: copy.errors.notAnArtist('album') });
    expect(message?.text).toContain('album');
  });

  it('confirms a finished (simulated) submit', () => {
    // Arrange
    const value = faker.music.artist();

    // Act
    const message = searchMessage(
      state({ value, status: 'submitted' }),
      parseArtistQuery(value),
      copy,
    );

    // Assert
    expect(message).toEqual({ tone: 'success', text: copy.submitted });
  });
});

describe('submitLabel', () => {
  it.each(['idle', 'invalid', 'submitted'] as const)('keeps the CTA label when %s', (status) => {
    // Arrange & Act
    const label = submitLabel(state({ status }), copy);

    // Assert
    expect(label).toBe(copy.submit);
  });

  it('shows progress while submitting', () => {
    // Arrange & Act
    const label = submitLabel(state({ status: 'submitting' }), copy);

    // Assert
    expect(label).toBe(copy.submitting);
  });
});
