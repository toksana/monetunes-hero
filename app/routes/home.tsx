import { buildMeta } from '~/lib/seo/buildMeta';
import { SITE } from '~/lib/seo/currentSite';
import { PAGES } from '~/lib/seo/pages';

import type { Route } from './+types/home';

export const meta: Route.MetaFunction = () => buildMeta(PAGES.home, SITE);

const Home = () => (
  <main className="mx-auto max-w-7xl px-6 py-24">
    <h1 className="text-5xl font-extrabold tracking-tight">
      Find royalties you’re <span className="text-accent">owed</span>.
    </h1>
  </main>
);

export default Home;
