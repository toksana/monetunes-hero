import { useId } from 'react';

import type { HeroContent } from '~/content/home';

import { RailPulses } from './RailPulses';
import { NETWORK_SOCIETIES, type SocietyNodeData } from './societies';
import {
  buildNetworkLayout,
  formatViewBox,
  type NetworkNode,
  type Point,
  SOCIETY_NETWORK_SPEC,
} from './societyLayout';

// Static for the whole app: computed once, not on every render.
const LAYOUT = buildNetworkLayout(SOCIETY_NETWORK_SPEC);
const HUB_RADIUS = 12;
const HUB_MARK_RATIO = 0.5;

const railPath = (from: Point, to: Point): string => `M${from.x},${from.y} L${to.x},${to.y}`;

const SocietyNode = ({
  node,
  society,
  moreLabel,
}: {
  node: NetworkNode;
  society: SocietyNodeData;
  moreLabel: string;
}) => (
  <g transform={`translate(${node.center.x} ${node.center.y})`}>
    <circle r={LAYOUT.nodeRadius} className="fill-line/4 stroke-line/18" strokeWidth={1} />
    {society.logo ? (
      <image
        href={society.logo}
        x={-society.size / 2}
        y={-society.size / 2}
        width={society.size}
        height={society.size}
        preserveAspectRatio="xMidYMid meet"
      />
    ) : (
      <text
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-accent text-[23px] font-bold tracking-tight"
      >
        {moreLabel}
      </text>
    )}
  </g>
);

const Hub = () => {
  const { center, size } = LAYOUT.hub;
  const mark = size * HUB_MARK_RATIO;
  return (
    <g transform={`translate(${center.x} ${center.y})`}>
      <rect
        x={-size / 2}
        y={-size / 2}
        width={size}
        height={size}
        rx={HUB_RADIUS}
        className="fill-accent"
      />
      <image
        href="/favicon-512.png"
        x={-mark / 2}
        y={-mark / 2}
        width={mark}
        height={mark}
        className="brightness-0 invert"
      />
    </g>
  );
};

interface SocietyNetworkProps {
  content: HeroContent['network'];
}

/** Societies on both sides, rails into the Monetunes hub, with pulses flowing in. */
export const SocietyNetwork = ({ content }: SocietyNetworkProps) => {
  const railGradientId = useId();
  const { viewBox, rails, nodes } = LAYOUT;

  return (
    <div className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
      <svg
        viewBox={formatViewBox(viewBox)}
        role="img"
        aria-label={content.label}
        className="block h-auto w-full"
        fill="none"
      >
        <defs>
          <linearGradient
            id={railGradientId}
            gradientUnits="userSpaceOnUse"
            x1={viewBox.x}
            x2={viewBox.x + viewBox.width}
            y1={0}
            y2={0}
          >
            <stop offset="0" style={{ stopColor: 'var(--color-line)', stopOpacity: 0.14 }} />
            <stop offset="0.5" style={{ stopColor: 'var(--color-line)', stopOpacity: 0.34 }} />
            <stop offset="1" style={{ stopColor: 'var(--color-line)', stopOpacity: 0.14 }} />
          </linearGradient>
        </defs>

        <g stroke={`url(#${railGradientId})`} strokeWidth={1.5} strokeLinecap="round">
          {rails.map(({ node, from, to }) => (
            <path key={`${node.side}-${node.index}`} d={railPath(from, to)} />
          ))}
        </g>

        {nodes.map((node, i) => {
          const society = NETWORK_SOCIETIES[i];
          return society ? (
            <SocietyNode
              key={society.name}
              node={node}
              society={society}
              moreLabel={content.moreSocieties}
            />
          ) : null;
        })}

        <RailPulses layout={LAYOUT} />
        <Hub />
      </svg>
    </div>
  );
};
