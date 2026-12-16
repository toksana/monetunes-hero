import { expect, test } from '@playwright/test';

import { SOCIETY_MARQUEE } from '../app/content/home';

// Runs in every viewport project: mobile (Pixel 7), tablet 768, desktop 1440.
test.describe('responsive hero', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has no horizontal scroll', async ({ page }) => {
    // Arrange & Act
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );

    // Assert
    expect(overflow).toBe(0);
  });

  test('shows the headline in the first screen', async ({ page }) => {
    // Arrange
    const heading = page.getByRole('heading', { level: 1 });

    // Act & Assert
    await expect(heading).toBeInViewport();
  });

  test('shows the search form', async ({ page }) => {
    // Arrange
    const search = page.getByRole('search');

    // Act & Assert
    await expect(search.getByRole('textbox')).toBeVisible();
    await expect(search.getByRole('button')).toBeVisible();
  });

  test('shows the society marquee with every logo loaded', async ({ page }) => {
    // Arrange
    const marquee = page.getByRole('region', { name: SOCIETY_MARQUEE.label });
    await marquee.scrollIntoViewIfNeeded();

    // Act
    const images = marquee.getByRole('img');

    // Assert
    await expect(images.first()).toBeVisible();
    await expect
      .poll(() =>
        images.evaluateAll((nodes) =>
          nodes.every((node) => node instanceof HTMLImageElement && node.naturalWidth > 0),
        ),
      )
      .toBe(true);
  });
});
