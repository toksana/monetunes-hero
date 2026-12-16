import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import {
  INITIAL_SEARCH_STATE,
  type SearchAction,
  searchReducer,
  type SearchState,
} from './searchState';

const run = (actions: SearchAction[], from: SearchState = INITIAL_SEARCH_STATE) =>
  actions.reduce(searchReducer, from);

const artistLink = () => `https://open.spotify.com/artist/${faker.string.alphanumeric(22)}`;

describe('searchReducer', () => {
  it('marks an empty submit as invalid', () => {
    // Arrange & Act
    const state = run([{ type: 'submit' }]);

    // Assert
    expect(state).toEqual({ value: '', status: 'invalid', error: 'empty' });
  });

  it('marks a non-artist Spotify link as invalid', () => {
    // Arrange
    const track = `https://open.spotify.com/track/${faker.string.alphanumeric(22)}`;

    // Act
    const state = run([{ type: 'change', value: track }, { type: 'submit' }]);

    // Assert
    expect(state.status).toBe('invalid');
    expect(state.error).toBe('not-an-artist');
  });

  it('goes idle → submitting → submitted for any valid name or artist link', () => {
    [faker.music.artist(), artistLink()].forEach((value) => {
      // Arrange
      const typed = run([{ type: 'change', value }]);

      // Act
      const submitting = searchReducer(typed, { type: 'submit' });
      const submitted = searchReducer(submitting, { type: 'settle' });

      // Assert
      expect(submitting.status).toBe('submitting');
      expect(submitted).toEqual({ value, status: 'submitted', error: null });
    });
  });

  it('clears an error as soon as the visitor types again', () => {
    // Arrange
    const invalid = run([{ type: 'submit' }]);

    // Act
    const state = searchReducer(invalid, { type: 'change', value: faker.music.artist() });

    // Assert
    expect(state.status).toBe('idle');
    expect(state.error).toBeNull();
  });

  it('ignores typing and repeated submits while submitting', () => {
    // Arrange
    const submitting = run([{ type: 'change', value: faker.music.artist() }, { type: 'submit' }]);

    // Act
    const afterChange = searchReducer(submitting, { type: 'change', value: 'other' });
    const afterSubmit = searchReducer(submitting, { type: 'submit' });

    // Assert
    expect(afterChange).toBe(submitting);
    expect(afterSubmit).toBe(submitting);
  });

  it('ignores settle when nothing is being submitted', () => {
    // Arrange & Act
    const state = run([{ type: 'settle' }]);

    // Assert
    expect(state).toBe(INITIAL_SEARCH_STATE);
  });
});
