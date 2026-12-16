import { expect, test } from '@playwright/test';

test('homepage renders the hero heading', async ({ page }) => {
  // Arrange & Act
  await page.goto('/');

  // Assert
  await expect(page.getByRole('heading', { level: 1 })).toContainText('royalties');
});
