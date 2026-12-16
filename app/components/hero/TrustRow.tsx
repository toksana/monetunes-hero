import { CheckIcon } from '~/components/icons';

interface TrustRowProps {
  points: readonly string[];
}

/** Reassurance right under the CTA, where the decision is made. */
export const TrustRow = ({ points }: TrustRowProps) => (
  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-fg-secondary">
    {points.map((point) => (
      <li key={point} className="flex items-center gap-1.5">
        <CheckIcon className="size-4 text-accent" />
        {point}
      </li>
    ))}
  </ul>
);
