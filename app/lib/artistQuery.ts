/**
 * Parses what a visitor types into the hero search: an artist name, a Spotify
 * artist link (URL or URI), or a Spotify link to something that is not an
 * artist (track, album, playlist), which deserves a specific hint.
 */

export type ArtistQuery =
  | { kind: 'empty' }
  | { kind: 'name'; name: string }
  | { kind: 'spotify-artist'; id: string }
  | { kind: 'spotify-other'; type: string };

export type ArtistQueryError = 'empty' | 'not-an-artist';

/** Spotify ids are 22 base62 characters. */
const SPOTIFY_ID = '[0-9A-Za-z]{22}';

// open.spotify.com/artist/<id>, with optional protocol, www, intl-xx locale
// segment, query string or trailing slash.
const SPOTIFY_URL = new RegExp(
  `^(?:https?://)?(?:open|play)\\.spotify\\.com/(?:intl-[a-z]{2}(?:-[a-z]{2})?/)?([a-z]+)/(${SPOTIFY_ID})(?:[/?#].*)?$`,
  'i',
);

const SPOTIFY_URI = new RegExp(`^spotify:([a-z]+):(${SPOTIFY_ID})$`, 'i');

const fromSpotify = (type: string, id: string): ArtistQuery =>
  type.toLowerCase() === 'artist'
    ? { kind: 'spotify-artist', id }
    : { kind: 'spotify-other', type: type.toLowerCase() };

export const parseArtistQuery = (input: string): ArtistQuery => {
  const value = input.trim();
  if (value === '') return { kind: 'empty' };

  const link = SPOTIFY_URL.exec(value) ?? SPOTIFY_URI.exec(value);
  const [, type, id] = link ?? [];
  if (type && id) return fromSpotify(type, id);

  return { kind: 'name', name: value.replace(/\s+/g, ' ') };
};

/** Why a query cannot be submitted, or null when it can. */
export const validateArtistQuery = (query: ArtistQuery): ArtistQueryError | null => {
  if (query.kind === 'empty') return 'empty';
  if (query.kind === 'spotify-other') return 'not-an-artist';
  return null;
};
