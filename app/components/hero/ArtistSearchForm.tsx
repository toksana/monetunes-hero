import { type SubmitEvent, useId, useRef } from 'react';

import { AlertIcon, CheckIcon, SearchIcon } from '~/components/icons';
import { Button } from '~/components/ui/Button';
import type { HeroContent } from '~/content/home';
import { useArtistSearch } from '~/hooks/useArtistSearch';
import { parseArtistQuery, validateArtistQuery } from '~/lib/artistQuery';
import { cn } from '~/lib/cn';

import { type SearchMessage, searchMessage, submitLabel } from './searchMessage';

const MESSAGE_ICON = {
  error: <AlertIcon className="size-4 shrink-0 text-accent" />,
  info: <CheckIcon className="size-4 shrink-0 text-accent" />,
  success: <CheckIcon className="size-4 shrink-0 text-accent" />,
} as const;

const Message = ({ id, message }: { id: string; message: SearchMessage | null }) => (
  // Always rendered so screen readers pick up changes in the live region.
  <p id={id} aria-live="polite" className="mt-3 min-h-5 text-sm text-fg-secondary">
    {message && (
      <span className="flex items-start gap-2">
        {MESSAGE_ICON[message.tone]}
        <span className={cn(message.tone === 'error' && 'text-fg-primary')}>{message.text}</span>
      </span>
    )}
  </p>
);

interface ArtistSearchFormProps {
  copy: HeroContent['search'];
  submitDelayMs?: number;
}

/** UI-only search: validates and confirms, but sends nothing. */
export const ArtistSearchForm = ({ copy, submitDelayMs }: ArtistSearchFormProps) => {
  const { state, query, change, submit } = useArtistSearch(submitDelayMs);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const messageId = useId();
  const invalid = state.status === 'invalid';
  const submitting = state.status === 'submitting';

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validateArtistQuery(parseArtistQuery(state.value))) inputRef.current?.focus();
    submit();
  };

  return (
    <form role="search" noValidate onSubmit={onSubmit} aria-busy={submitting}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor={inputId} className="sr-only">
            {copy.label}
          </label>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-secondary" />
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            placeholder={copy.placeholder}
            value={state.value}
            readOnly={submitting}
            aria-invalid={invalid}
            aria-describedby={messageId}
            onChange={(event) => {
              change(event.target.value);
            }}
            className={cn(
              'h-12 w-full rounded-sm border bg-surface-1 pr-4 pl-11 text-base text-fg-primary transition-colors duration-fast ease-out-brand placeholder:text-fg-secondary',
              'focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              invalid ? 'border-accent' : 'border-line/14 hover:border-line/22',
            )}
          />
        </div>
        <Button type="submit" size="lg" disabled={submitting} className="sm:min-w-48">
          {submitLabel(state, copy)}
        </Button>
      </div>
      <Message id={messageId} message={searchMessage(state, query, copy)} />
    </form>
  );
};
