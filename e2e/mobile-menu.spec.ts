import { expect, test } from '@playwright/test';

import { HEADER } from '../app/content/home';

const DESKTOP_MIN_WIDTH = 1024; // Tailwind `lg`: the burger menu is replaced by the full nav

test.describe('mobile menu', () => {
  test.beforeEach(async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) >= DESKTOP_MIN_WIDTH, 'The burger menu exists below lg only');
    await page.goto('/');
  });

  test('opens a labelled dialog and locks page scroll', async ({ page }) => {
    // Arrange
    await page.evaluate(() => {
      window.scrollTo(0, 100);
    });
    await page.getByRole('button', { name: HEADER.mobileMenu.open }).click();
    await expect(page.getByRole('dialog', { name: HEADER.mobileMenu.title })).toBeVisible();
    // Read after opening: removing the scrollbar can reflow the page and clamp scrollY.
    const scrollWhileOpen = await page.evaluate(() => window.scrollY);

    // Act
    await page.mouse.wheel(0, 600);

    // Assert
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollWhileOpen);
  });

  test('closes on Escape and returns focus to the menu button', async ({ page }) => {
    // Arrange
    const trigger = page.getByRole('button', { name: HEADER.mobileMenu.open });
    await trigger.click();
    await expect(page.getByRole('dialog')).toBeVisible();

    // Act
    await page.keyboard.press('Escape');

    // Assert
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  });
});

test.describe('desktop navigation', () => {
  test('shows the full nav instead of the burger from lg up', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) < DESKTOP_MIN_WIDTH, 'Desktop nav is lg and up');

    // Arrange & Act
    await page.goto('/');

    // Assert
    await expect(page.getByRole('button', { name: HEADER.mobileMenu.open })).toBeHidden();
    await expect(page.getByRole('button', { name: HEADER.useCases.label })).toBeVisible();
  });
});
