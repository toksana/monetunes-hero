import { type ArtistQueryError, parseArtistQuery, validateArtistQuery } from '~/lib/artistQuery';

/**
 * State machine of the hero search form (UI only, nothing is sent):
 * idle ⇄ invalid, idle → submitting → submitted, any input change → idle.
 */

export type SearchStatus = 'idle' | 'invalid' | 'submitting' | 'submitted';

export interface SearchState {
  value: string;
  status: SearchStatus;
  error: ArtistQueryError | null;
}

export type SearchAction =
  { type: 'change'; value: string } | { type: 'submit' } | { type: 'settle' };

export const INITIAL_SEARCH_STATE: SearchState = {
  value: '',
  status: 'idle',
  error: null,
};

const submit = (state: SearchState): SearchState => {
  const error = validateArtistQuery(parseArtistQuery(state.value));
  return error
    ? { ...state, status: 'invalid', error }
    : { ...state, status: 'submitting', error: null };
};

export const searchReducer = (state: SearchState, action: SearchAction): SearchState => {
  if (state.status === 'submitting' && action.type !== 'settle') return state;

  switch (action.type) {
    case 'change':
      return { ...state, value: action.value, status: 'idle', error: null };
    case 'submit':
      return submit(state);
    case 'settle':
      return state.status === 'submitting' ? { ...state, status: 'submitted' } : state;
  }
};
