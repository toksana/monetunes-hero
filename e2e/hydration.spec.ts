import { expect, test } from '@playwright/test';

// What Netlify adds to every HTML response (seen on the live deploy): a comment
// right after <meta charset> and a script after </html>.
const HOST_COMMENT = '\n<!-- This site is hosted on Netlify. -->';
const HOST_SCRIPT = '<script async src="/.netlify/scripts/hud"></script>\n';
const CHARSET = '<meta charSet="utf-8"/>';

const injectLikeNetlify = (html: string): string =>
  html.replace(CHARSET, `${CHARSET}${HOST_COMMENT}`) + HOST_SCRIPT;

test.describe('hydration', () => {
  test('stays clean when the host injects nodes into the HTML', async ({ page }) => {
    // Arrange
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route('/', async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, body: injectLikeNetlify(await response.text()) });
    });

    // Act
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Assert
    expect(errors).toEqual([]);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
