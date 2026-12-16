import { expect, type Page, test } from '@playwright/test';

import { HERO } from '../app/content/home';

const copy = HERO.search;

const searchForm = (page: Page) => {
  const form = page.getByRole('search');
  return {
    form,
    input: form.getByRole('textbox', { name: copy.label }),
    submit: form.getByRole('button', { name: copy.submit }),
  };
};

test.describe('artist search (UI only)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('rejects an empty query and points the input at the error', async ({ page }) => {
    // Arrange
    const { input, submit } = searchForm(page);

    // Act
    await submit.click();

    // Assert
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(copy.errors.empty);
    await expect(input).toBeFocused();
  });

  test('recognises a Spotify artist link while typing', async ({ page }) => {
    // Arrange
    const { input } = searchForm(page);

    // Act
    await input.fill('https://open.spotify.com/artist/0OdUWJ0sBjDrqHygGUXeCF');

    // Assert
    await expect(input).toHaveAccessibleDescription(copy.artistDetected);
    await expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  test('shows a busy state, then says that nothing was sent', async ({ page }) => {
    // Arrange
    const { form, input, submit } = searchForm(page);
    await input.fill('Roberta Flack');

    // Act
    await submit.click();

    // Assert
    await expect(form).toHaveAttribute('aria-busy', 'true');
    await expect(form).toHaveAttribute('aria-busy', 'false');
    await expect(input).toHaveAccessibleDescription(copy.submitted);
  });
});
