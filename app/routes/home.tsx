import { SiteHeader } from '~/components/header/SiteHeader';
import { HEADER } from '~/content/home';
import { buildMeta } from '~/lib/seo/buildMeta';
import { SITE } from '~/lib/seo/currentSite';
import { PAGES } from '~/lib/seo/pages';

import type { Route } from './+types/home';

const MAIN_ID = 'main';

export const meta: Route.MetaFunction = () => buildMeta(PAGES.home, SITE);

const Home = () => (
  <>
    <SiteHeader content={HEADER} mainId={MAIN_ID} />
    <main id={MAIN_ID} className="mx-auto max-w-7xl px-6 pt-32 pb-24">
      <h1 className="text-5xl font-extrabold tracking-tight">
        Find royalties you’re <span className="text-accent">owed</span>.
      </h1>
    </main>
  </>
);

export default Home;
