import { faker } from '@faker-js/faker';

import type { PageSeo } from './pages';
import { createSiteConfig, type SiteConfig } from './site';

/** Test-only factories for SEO data. Not imported by app code. */

export const randomPath = (): string =>
  `/${faker.helpers.multiple(() => faker.lorem.slug({ min: 1, max: 2 }), { count: { min: 0, max: 3 } }).join('/')}`;

export const randomSiteUrl = (): string => {
  const origin = faker.internet.url({ appendSlash: false });
  return faker.datatype.boolean() ? `${origin}/` : origin;
};

export const makeSite = (overrides: Partial<SiteConfig> = {}): SiteConfig => ({
  ...createSiteConfig(randomSiteUrl()),
  ...overrides,
});

export const makePage = (overrides: Partial<PageSeo> = {}): PageSeo => ({
  path: randomPath(),
  title: faker.lorem.sentence({ min: 3, max: 6 }),
  description: faker.lorem.sentences(2),
  ogImage: `/og/${faker.lorem.slug(1)}.png`,
  ogImageAlt: faker.lorem.sentence(),
  changefreq: faker.helpers.arrayElement(['daily', 'weekly', 'monthly', 'yearly']),
  priority: faker.number.float({ min: 0, max: 1, fractionDigits: 1 }),
  ...overrides,
});
