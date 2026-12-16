import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';

import { landingTiming, pulseSchedule } from '~/lib/motion';

import type { NetworkLayout, Point } from './societyLayout';

/** Share of a rail covered by one pulse (pathLength units, 0–1). */
const PULSE_LENGTH = 0.22;
/** Seconds the landing ring takes to fade out. */
const RING_DURATION = 0.9;
const RING_SCALE = 1.16;
const RING_OPACITY = 0.7;
const HUB_RADIUS = 12;

const railPath = (from: Point, to: Point): string => `M${from.x},${from.y} L${to.x},${to.y}`;

interface RailPulsesProps {
  layout: NetworkLayout;
}

/**
 * Red pulses travel each rail into the hub; a ring flashes on the hub as each
 * one lands. Server and client render identical, invisible markup; motion
 * starts after hydration and never starts under reduced motion.
 */
export const RailPulses = ({ layout }: RailPulsesProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const schedule = pulseSchedule(layout.rails.length);
  const { center, size } = layout.hub;

  return (
    <g aria-hidden="true" className="stroke-accent" fill="none">
      {layout.rails.map((rail, i) => {
        const pulse = schedule[i];
        if (!pulse) return null;
        const ring = landingTiming(pulse, RING_DURATION);
        const key = `${rail.node.side}-${rail.node.index}`;
        // Per-value transitions do not inherit the shared timing, so spread it in.
        const loop = { ...pulse, repeat: Infinity };

        return (
          <g key={key}>
            <m.path
              d={railPath(rail.from, rail.to)}
              strokeWidth={2.5}
              strokeLinecap="round"
              initial={{ pathLength: PULSE_LENGTH, pathOffset: 0, opacity: 0 }}
              animate={
                reduceMotion
                  ? undefined
                  : { pathOffset: [0, 1 - PULSE_LENGTH], opacity: [0, 1, 1, 0] }
              }
              transition={{
                pathOffset: { ...loop, ease: 'easeInOut' },
                opacity: { ...loop, times: [0, 0.15, 0.85, 1], ease: 'linear' },
              }}
            />
            <m.rect
              x={center.x - size / 2}
              y={center.y - size / 2}
              width={size}
              height={size}
              rx={HUB_RADIUS}
              strokeWidth={1.5}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              initial={{ opacity: 0, scale: 1 }}
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: [0, RING_OPACITY, 0], scale: [1, 1, RING_SCALE] }
              }
              transition={{ ...ring, repeat: Infinity, times: [0, 0.08, 1], ease: 'easeOut' }}
            />
          </g>
        );
      })}
    </g>
  );
};
