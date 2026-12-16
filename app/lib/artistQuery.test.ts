import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import { parseArtistQuery, validateArtistQuery } from './artistQuery';

const SAMPLES = 30;
const spotifyId = () => faker.string.alphanumeric(22);

const artistUrl = (id: string): string => {
  const protocol = faker.helpers.arrayElement(['https://', 'http://', '']);
  const host = faker.helpers.arrayElement([
    'open.spotify.com',
    'OPEN.Spotify.com',
    'play.spotify.com',
  ]);
  const locale = faker.helpers.arrayElement(['', 'intl-de/', 'intl-pt-br/']);
  const suffix = faker.helpers.arrayElement([
    '',
    '/',
    `?si=${faker.string.alphanumeric(16)}`,
    '#top',
  ]);
  return `${protocol}${host}/${locale}artist/${id}${suffix}`;
};

describe('parseArtistQuery', () => {
  it('recognises any Spotify artist URL shape and extracts its id', () => {
    Array.from({ length: SAMPLES }).forEach(() => {
      // Arrange
      const id = spotifyId();
      const input = `  ${artistUrl(id)} `;

      // Act
      const query = parseArtistQuery(input);

      // Assert
      expect(query).toEqual({ kind: 'spotify-artist', id });
    });
  });

  it('recognises Spotify artist URIs', () => {
    // Arrange
    const id = spotifyId();

    // Act
    const query = parseArtistQuery(`spotify:artist:${id}`);

    // Assert
    expect(query).toEqual({ kind: 'spotify-artist', id });
  });

  it.each(['track', 'album', 'playlist', 'show'])(
    'flags a Spotify %s link as not an artist',
    (type) => {
      // Arrange
      const input = `https://open.spotify.com/${type}/${spotifyId()}`;

      // Act
      const query = parseArtistQuery(input);

      // Assert
      expect(query).toEqual({ kind: 'spotify-other', type });
    },
  );

  it('treats any other text as an artist name, trimmed with single spaces', () => {
    Array.from({ length: SAMPLES }).forEach(() => {
      // Arrange
      const name = faker.music.artist();
      const messy = `  ${name.split(' ').join('   ')}\t`;

      // Act
      const query = parseArtistQuery(messy);

      // Assert
      expect(query).toEqual({ kind: 'name', name: name.replace(/\s+/g, ' ').trim() });
    });
  });

  it.each([
    'https://open.spotify.com/artist/tooShort',
    'https://evil.example/open.spotify.com/artist/0OdUWJ0sBjDrqHygGUXeCF',
    'spotify artist 0OdUWJ0sBjDrqHygGUXeCF',
  ])('does not mistake %s for a Spotify link', (input) => {
    // Arrange & Act
    const query = parseArtistQuery(input);

    // Assert
    expect(query.kind).toBe('name');
  });

  it.each(['', '   ', '\n\t'])('returns empty for blank input %j', (input) => {
    // Arrange & Act
    const query = parseArtistQuery(input);

    // Assert
    expect(query).toEqual({ kind: 'empty' });
  });
});

describe('validateArtistQuery', () => {
  it('accepts names and artist links', () => {
    // Arrange
    const valid = [
      parseArtistQuery(faker.music.artist()),
      parseArtistQuery(artistUrl(spotifyId())),
    ];

    // Act
    const errors = valid.map(validateArtistQuery);

    // Assert
    expect(errors).toEqual([null, null]);
  });

  it('rejects empty input and non-artist links with a reason', () => {
    // Arrange
    const empty = parseArtistQuery(' ');
    const track = parseArtistQuery(`https://open.spotify.com/track/${spotifyId()}`);

    // Act & Assert
    expect(validateArtistQuery(empty)).toBe('empty');
    expect(validateArtistQuery(track)).toBe('not-an-artist');
  });
});
