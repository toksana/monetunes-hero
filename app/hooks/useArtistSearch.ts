import { useEffect, useReducer } from 'react';

import { INITIAL_SEARCH_STATE, searchReducer } from '~/components/hero/searchState';
import { parseArtistQuery } from '~/lib/artistQuery';

/** How long the fake "Estimating…" state lasts. No request is made. */
export const SIMULATED_SUBMIT_MS = 1200;

export const useArtistSearch = (submitDelayMs = SIMULATED_SUBMIT_MS) => {
  const [state, dispatch] = useReducer(searchReducer, INITIAL_SEARCH_STATE);

  useEffect(() => {
    if (state.status !== 'submitting') return;
    const timer = setTimeout(() => {
      dispatch({ type: 'settle' });
    }, submitDelayMs);
    return () => {
      clearTimeout(timer);
    };
  }, [state.status, submitDelayMs]);

  return {
    state,
    query: parseArtistQuery(state.value),
    change: (value: string) => {
      dispatch({ type: 'change', value });
    },
    submit: () => {
      dispatch({ type: 'submit' });
    },
  };
};
