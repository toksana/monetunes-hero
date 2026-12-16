import { expect, type Page, test } from '@playwright/test';

/** CSS and Web Animations still running after the page settles (the marquee and pulses loop forever). */
const runningAnimations = (page: Page): Promise<number> =>
  page.evaluate(
    () => document.getAnimations().filter((animation) => animation.playState === 'running').length,
  );

test.describe('motion', () => {
  test('animates the marquee and pulses by default', async ({ page }) => {
    // Arrange & Act
    await page.goto('/');

    // Assert: the control case, so the reduced-motion test cannot pass vacuously
    await expect.poll(() => runningAnimations(page)).toBeGreaterThan(0);
  });

  test.describe('with prefers-reduced-motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('runs no animations at all', async ({ page }) => {
      // Arrange & Act
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      // Assert
      expect(await runningAnimations(page)).toBe(0);
    });
  });
});
