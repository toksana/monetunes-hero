import { expect, test } from '@playwright/test';

import { HERO } from '../app/content/home';
import { PAGES } from '../app/lib/seo/pages';
import { PRODUCTION_SITE_URL } from '../app/lib/seo/site';

const home = PAGES.home;
const absolute = (path: string): string => new URL(path, PRODUCTION_SITE_URL).href;

test.describe('pre-rendered homepage, as a crawler sees it (no JavaScript)', () => {
  test.use({ javaScriptEnabled: false });

  test.beforeEach(async ({ page }) => {
    await page.goto(home.path);
  });

  test('has the page title, description and canonical URL', async ({ page }) => {
    // Arrange
    const head = page.locator('head');

    // Act & Assert
    await expect(page).toHaveTitle(home.title);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(head.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      home.description,
    );
    await expect(head.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      absolute(home.path),
    );
  });

  test('has Open Graph and Twitter tags with absolute URLs', async ({ page }) => {
    // Arrange
    const meta = (key: string) => page.locator(`meta[property="${key}"], meta[name="${key}"]`);

    // Act & Assert
    await expect(meta('og:url')).toHaveAttribute('content', absolute(home.path));
    await expect(meta('og:title')).toHaveAttribute('content', home.title);
    await expect(meta('og:image')).toHaveAttribute('content', absolute(home.ogImage));
    await expect(meta('twitter:card')).toHaveAttribute('content', 'summary_large_image');
    await expect(meta('twitter:image')).toHaveAttribute('content', absolute(home.ogImage));
  });

  test('embeds Organization and WebSite JSON-LD', async ({ page }) => {
    // Arrange
    const json = await page.locator('script[type="application/ld+json"]').textContent();

    // Act
    const nodes = JSON.parse(json ?? '[]') as { '@type': string }[];

    // Assert
    expect(nodes.map((node) => node['@type'])).toEqual(['Organization', 'WebSite']);
  });

  test('renders the hero content without hydration', async ({ page }) => {
    // Arrange
    const heading = page.getByRole('heading', { level: 1 });

    // Act & Assert
    await expect(heading).toContainText(HERO.headline.highlight);
    await expect(page.getByText(HERO.subtitle)).toBeVisible();
    await expect(page.getByRole('search')).toBeVisible();
  });
});

test.describe('crawler files', () => {
  test('the OG image is served as a PNG', async ({ request }) => {
    // Arrange & Act
    const response = await request.get(home.ogImage);

    // Assert
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toBe('image/png');
  });

  test('sitemap.xml lists the canonical URL of every page', async ({ request }) => {
    // Arrange & Act
    const xml = await (await request.get('/sitemap.xml')).text();

    // Assert
    expect(xml).toContain(`<loc>${absolute(home.path)}</loc>`);
  });

  test('robots.txt allows crawling and points at the sitemap', async ({ request }) => {
    // Arrange & Act
    const robots = await (await request.get('/robots.txt')).text();

    // Assert
    expect(robots).toContain('Allow: /');
    expect(robots).toContain(`Sitemap: ${absolute('/sitemap.xml')}`);
  });
});
