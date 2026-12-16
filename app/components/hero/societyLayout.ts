/**
 * Geometry of the "societies → Monetunes" diagram. Pure math, no DOM: it
 * returns coordinates in viewBox units and the component only draws them.
 *
 * Layout (as on monetunes.com): a square hub in the middle, a column of
 * circular society nodes on each side, and one rail per node. Rails end on
 * anchors spread along the hub's facing side, so they fan in instead of all
 * aiming at the hub's centre.
 */

export interface Point {
  x: number;
  y: number;
}

export interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type Side = 'left' | 'right';

export interface NetworkSpec {
  hub: { center: Point; size: number };
  /** Horizontal distance from hub centre to each node column. */
  columnOffset: number;
  /** Vertical distance between nodes in a column. */
  rowGap: number;
  nodeRadius: number;
  nodesPerSide: number;
  /** Space between a rail end and the shape it points at. */
  railGap: number;
  /** Vertical spacing of rail anchors along the hub side. */
  anchorSpread: number;
}

export interface NetworkNode {
  side: Side;
  index: number;
  center: Point;
}

export interface Rail {
  node: NetworkNode;
  /** Starts at the node, ends at the hub: pulses travel in this direction. */
  from: Point;
  to: Point;
}

export interface NetworkLayout {
  viewBox: ViewBox;
  hub: { center: Point; size: number };
  nodeRadius: number;
  nodes: NetworkNode[];
  rails: Rail[];
}

const SIDES: readonly Side[] = ['left', 'right'];

const direction = (side: Side): -1 | 1 => (side === 'left' ? -1 : 1);

/** Offset of row `index` from the column's vertical centre. */
const rowOffset = (index: number, count: number, gap: number): number =>
  (index - (count - 1) / 2) * gap;

/** Point at `distance` from `center` in the direction of `target`. */
export const pointToward = (center: Point, target: Point, distance: number): Point => {
  const dx = target.x - center.x;
  const dy = target.y - center.y;
  const length = Math.hypot(dx, dy);
  if (length === 0) return center;
  return { x: center.x + (dx / length) * distance, y: center.y + (dy / length) * distance };
};

const placeNodes = (spec: NetworkSpec): NetworkNode[] =>
  SIDES.flatMap((side) =>
    Array.from({ length: spec.nodesPerSide }, (_, index) => ({
      side,
      index,
      center: {
        x: spec.hub.center.x + direction(side) * spec.columnOffset,
        y: spec.hub.center.y + rowOffset(index, spec.nodesPerSide, spec.rowGap),
      },
    })),
  );

const hubAnchor = (spec: NetworkSpec, node: NetworkNode): Point => ({
  x: spec.hub.center.x + direction(node.side) * (spec.hub.size / 2 + spec.railGap),
  y: spec.hub.center.y + rowOffset(node.index, spec.nodesPerSide, spec.anchorSpread),
});

const buildRail = (spec: NetworkSpec, node: NetworkNode): Rail => {
  const to = hubAnchor(spec, node);
  return { node, from: pointToward(node.center, to, spec.nodeRadius + spec.railGap), to };
};

/** Tight box around every node and the hub, plus `padding` on each side. */
const fitViewBox = (spec: NetworkSpec, nodes: NetworkNode[], padding: number): ViewBox => {
  const half = spec.hub.size / 2;
  const xs = nodes.flatMap((n) => [n.center.x - spec.nodeRadius, n.center.x + spec.nodeRadius]);
  const ys = nodes.flatMap((n) => [n.center.y - spec.nodeRadius, n.center.y + spec.nodeRadius]);
  const minX = Math.min(...xs, spec.hub.center.x - half) - padding;
  const minY = Math.min(...ys, spec.hub.center.y - half) - padding;
  const maxX = Math.max(...xs, spec.hub.center.x + half) + padding;
  const maxY = Math.max(...ys, spec.hub.center.y + half) + padding;
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
};

export const buildNetworkLayout = (spec: NetworkSpec, padding = 2): NetworkLayout => {
  const nodes = placeNodes(spec);
  return {
    viewBox: fitViewBox(spec, nodes, padding),
    hub: spec.hub,
    nodeRadius: spec.nodeRadius,
    nodes,
    rails: nodes.map((node) => buildRail(spec, node)),
  };
};

/** Proportions of the live site's diagram. */
export const SOCIETY_NETWORK_SPEC: NetworkSpec = {
  hub: { center: { x: 0, y: 0 }, size: 132 },
  columnOffset: 216,
  rowGap: 118,
  nodeRadius: 48,
  nodesPerSide: 3,
  railGap: 10,
  anchorSpread: 41.5,
};

export const formatViewBox = ({ x, y, width, height }: ViewBox): string =>
  `${x} ${y} ${width} ${height}`;
