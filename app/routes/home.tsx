import { SiteHeader } from '~/components/header/SiteHeader';
import { Hero } from '~/components/hero/Hero';
import { SocietyNetwork } from '~/components/hero/SocietyNetwork';
import { HEADER, HERO } from '~/content/home';
import { buildMeta } from '~/lib/seo/buildMeta';
import { SITE } from '~/lib/seo/currentSite';
import { PAGES } from '~/lib/seo/pages';

import type { Route } from './+types/home';

const MAIN_ID = 'main';

export const meta: Route.MetaFunction = () => buildMeta(PAGES.home, SITE);

const Home = () => (
  <>
    <SiteHeader content={HEADER} mainId={MAIN_ID} />
    <main id={MAIN_ID}>
      <Hero content={HERO} illustration={<SocietyNetwork content={HERO.network} />} />
    </main>
  </>
);

export default Home;
