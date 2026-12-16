import { faker } from '@faker-js/faker';
import { describe, expect, it } from 'vitest';

import {
  buildNetworkLayout,
  formatViewBox,
  type NetworkSpec,
  type Point,
  pointToward,
  SOCIETY_NETWORK_SPEC,
} from './societyLayout';

const SAMPLES = 40;
const PRECISION = 6;

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Index access that fails the test instead of returning undefined. */
const at = <T>(items: readonly T[], index: number): T => {
  const item = items[index];
  if (item === undefined) throw new Error(`No item at index ${index}`);
  return item;
};

/** Random but sensible specs: nodes never overlap the hub. */
const randomSpec = (): NetworkSpec => {
  const size = faker.number.int({ min: 40, max: 200 });
  const nodeRadius = faker.number.int({ min: 10, max: 60 });
  const railGap = faker.number.int({ min: 0, max: 12 });
  return {
    hub: {
      center: {
        x: faker.number.int({ min: -500, max: 500 }),
        y: faker.number.int({ min: -500, max: 500 }),
      },
      size,
    },
    columnOffset: size / 2 + nodeRadius + railGap * 2 + faker.number.int({ min: 20, max: 200 }),
    rowGap: nodeRadius * 2 + faker.number.int({ min: 4, max: 80 }),
    nodeRadius,
    nodesPerSide: faker.number.int({ min: 1, max: 5 }),
    railGap,
    anchorSpread: faker.number.int({ min: 0, max: Math.floor(size / 2 / 3) }),
  };
};

describe('buildNetworkLayout', () => {
  it('keeps every node and the hub inside the viewBox', () => {
    Array.from({ length: SAMPLES }, randomSpec).forEach((spec) => {
      // Arrange & Act
      const { viewBox, nodes, hub } = buildNetworkLayout(spec);

      // Assert
      const inside = (p: Point, margin: number) =>
        p.x - margin >= viewBox.x &&
        p.y - margin >= viewBox.y &&
        p.x + margin <= viewBox.x + viewBox.width &&
        p.y + margin <= viewBox.y + viewBox.height;
      nodes.forEach((node) => {
        expect(inside(node.center, spec.nodeRadius)).toBe(true);
      });
      expect(inside(hub.center, hub.size / 2)).toBe(true);
    });
  });

  it('starts every rail on the node outline (radius + gap) and ends it beside the hub', () => {
    Array.from({ length: SAMPLES }, randomSpec).forEach((spec) => {
      // Arrange & Act
      const { rails, hub } = buildNetworkLayout(spec);

      // Assert
      rails.forEach(({ node, from, to }) => {
        expect(distance(from, node.center)).toBeCloseTo(spec.nodeRadius + spec.railGap, PRECISION);
        expect(Math.abs(to.x - hub.center.x)).toBeCloseTo(hub.size / 2 + spec.railGap, PRECISION);
        expect(Math.abs(to.y - hub.center.y)).toBeLessThanOrEqual(hub.size / 2);
        expect(Math.sign(to.x - hub.center.x)).toBe(Math.sign(node.center.x - hub.center.x));
      });
    });
  });

  it('builds one rail per node, mirrored left and right', () => {
    Array.from({ length: SAMPLES }, randomSpec).forEach((spec) => {
      // Arrange & Act
      const { nodes, rails, hub } = buildNetworkLayout(spec);

      // Assert
      expect(nodes).toHaveLength(spec.nodesPerSide * 2);
      expect(rails).toHaveLength(nodes.length);
      const left = nodes.filter((n) => n.side === 'left');
      const right = nodes.filter((n) => n.side === 'right');
      left.forEach((node, i) => {
        expect(hub.center.x - node.center.x).toBeCloseTo(
          at(right, i).center.x - hub.center.x,
          PRECISION,
        );
        expect(node.center.y).toBeCloseTo(at(right, i).center.y, PRECISION);
      });
    });
  });

  it('never lets nodes in a column overlap', () => {
    Array.from({ length: SAMPLES }, randomSpec).forEach((spec) => {
      // Arrange & Act
      const { nodes } = buildNetworkLayout(spec);

      // Assert
      const left = nodes.filter((n) => n.side === 'left');
      left.slice(1).forEach((node, i) => {
        expect(distance(node.center, at(left, i).center)).toBeGreaterThanOrEqual(
          spec.nodeRadius * 2,
        );
      });
    });
  });

  it('reproduces the live site viewBox size for the default spec', () => {
    // Arrange & Act
    const { viewBox } = buildNetworkLayout(SOCIETY_NETWORK_SPEC, 0);

    // Assert
    expect(viewBox.width).toBe(2 * (216 + 48));
    expect(viewBox.height).toBe(2 * 118 + 2 * 48);
    expect(formatViewBox(viewBox)).toBe('-264 -166 528 332');
  });
});

describe('pointToward', () => {
  it('returns a point at the requested distance in the target direction', () => {
    Array.from({ length: SAMPLES }).forEach(() => {
      // Arrange
      const center = {
        x: faker.number.float({ min: -100, max: 100 }),
        y: faker.number.float({ min: -100, max: 100 }),
      };
      const target = {
        x: faker.number.float({ min: -100, max: 100 }),
        y: faker.number.float({ min: -100, max: 100 }),
      };
      const length = faker.number.float({ min: 0, max: 50 });

      // Act
      const point = pointToward(center, target, length);

      // Assert
      expect(distance(point, center)).toBeCloseTo(length, PRECISION);
      expect(distance(point, target)).toBeCloseTo(
        Math.abs(distance(center, target) - length),
        PRECISION,
      );
    });
  });

  it('stays at the centre when the target is the centre', () => {
    // Arrange
    const center = { x: 3, y: 4 };

    // Act
    const point = pointToward(center, center, 10);

    // Assert
    expect(point).toEqual(center);
  });
});
