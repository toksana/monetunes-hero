import type { HeroContent } from '~/content/home';
import type { ArtistQuery } from '~/lib/artistQuery';

import type { SearchState } from './searchState';

export type SearchMessageTone = 'error' | 'info' | 'success';

export interface SearchMessage {
  tone: SearchMessageTone;
  text: string;
}

/** The single line under the search field, or null when there is nothing to say. */
export const searchMessage = (
  state: SearchState,
  query: ArtistQuery,
  copy: HeroContent['search'],
): SearchMessage | null => {
  if (state.status === 'invalid' && state.error === 'empty') {
    return { tone: 'error', text: copy.errors.empty };
  }
  if (state.status === 'invalid' && query.kind === 'spotify-other') {
    return { tone: 'error', text: copy.errors.notAnArtist(query.type) };
  }
  if (state.status === 'submitted') {
    return { tone: 'success', text: copy.submitted };
  }
  if (query.kind === 'spotify-artist') {
    return { tone: 'info', text: copy.artistDetected };
  }
  return null;
};

/** A fixed label (min-width on the button covers "Estimating…"), so the field never resizes. */
export const submitLabel = (state: SearchState, copy: HeroContent['search']): string =>
  state.status === 'submitting' ? copy.submitting : copy.submit;
