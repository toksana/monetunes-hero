import aacimh from '~/assets/societies/marquee/aacimh.webp';
import abramus from '~/assets/societies/marquee/abramus.webp';
import acam from '~/assets/societies/marquee/acam.webp';
import acdam from '~/assets/societies/marquee/acdam.webp';
import acum from '~/assets/societies/marquee/acum.webp';
import addaf from '~/assets/societies/marquee/addaf.webp';
import aei from '~/assets/societies/marquee/aei.webp';
import agadu from '~/assets/societies/marquee/agadu.webp';
import akkaLaa from '~/assets/societies/marquee/akka-laa.webp';
import akm from '~/assets/societies/marquee/akm.webp';
import albautor from '~/assets/societies/marquee/albautor.webp';
import amar from '~/assets/societies/marquee/amar.webp';

/**
 * Logos in the "We reconcile across 200+ societies" marquee, in the live
 * site's order. `slug` is the file name in app/assets/societies/marquee;
 * `width`/`height` are the file's intrinsic size (checked by the test), so
 * the browser reserves the right box before the image loads.
 */
export interface MarqueeLogo {
  slug: string;
  name: string;
  src: string;
  width: number;
  height: number;
}

const SQUARE = 160;

export const MARQUEE_SOCIETIES: readonly MarqueeLogo[] = [
  { slug: 'aacimh', name: 'AACIMH', src: aacimh, width: SQUARE, height: SQUARE },
  { slug: 'abramus', name: 'ABRAMUS', src: abramus, width: SQUARE, height: SQUARE },
  { slug: 'acam', name: 'ACAM', src: acam, width: SQUARE, height: SQUARE },
  { slug: 'acdam', name: 'ACDAM', src: acdam, width: SQUARE, height: SQUARE },
  { slug: 'acum', name: 'ACUM', src: acum, width: SQUARE, height: SQUARE },
  { slug: 'addaf', name: 'ADDAF', src: addaf, width: SQUARE, height: SQUARE },
  { slug: 'aei', name: 'AEI Guatemala', src: aei, width: SQUARE, height: SQUARE },
  { slug: 'agadu', name: 'AGADU', src: agadu, width: SQUARE, height: SQUARE },
  { slug: 'akka-laa', name: 'AKKA/LAA', src: akkaLaa, width: 155, height: 111 },
  { slug: 'akm', name: 'AKM', src: akm, width: 155, height: 151 },
  { slug: 'albautor', name: 'ALBAUTOR', src: albautor, width: SQUARE, height: SQUARE },
  { slug: 'amar', name: 'AMAR', src: amar, width: SQUARE, height: SQUARE },
];
