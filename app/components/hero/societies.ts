import ascap from '~/assets/societies/ascap.png';
import gema from '~/assets/societies/gema.png';
import jasrac from '~/assets/societies/jasrac.png';
import prs from '~/assets/societies/prs.png';
import sacem from '~/assets/societies/sacem.png';

/**
 * Societies drawn around the hub, in node order: left column top to bottom,
 * then right column. `size` is the logo's box in viewBox units, tuned per logo
 * for equal visual weight (same values as the live site). A null logo is the
 * "200+" node.
 */
export interface SocietyNodeData {
  name: string;
  logo: string | null;
  size: number;
}

export const NETWORK_SOCIETIES: readonly SocietyNodeData[] = [
  { name: 'PRS for Music', logo: prs, size: 38 },
  { name: 'GEMA', logo: gema, size: 37 },
  { name: 'SACEM', logo: sacem, size: 50 },
  { name: 'ASCAP', logo: ascap, size: 56 },
  { name: 'JASRAC', logo: jasrac, size: 56 },
  { name: '200+ societies', logo: null, size: 0 },
];
