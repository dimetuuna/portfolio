import { expect, test } from '@playwright/test';

test('opens a project, shows metadata and returns to work', async ({ page }) => {
  await page.goto('/en/work/rest-countries-api');
  await expect(page.locator('[data-hydrated="true"]').first()).toBeVisible();
  await expect(page).toHaveURL('/en/work/rest-countries-api');
  await expect(page.getByRole('heading', { level: 1, name: 'REST Countries API' })).toBeVisible();
  await expect(page.getByText('Frontend Mentor')).toBeVisible();
  await expect(page.getByText('Web App')).toBeVisible();
  await expect(page.getByRole('link', { name: /Live Preview/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Code/ })).toHaveAttribute(
    'href',
    'https://github.com/dimetuuna/rest-countries-api',
  );

  await page.getByRole('link', { name: /Back/ }).click();
  await expect(page).toHaveURL('/en#work');
  await expect(page.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
});

test('project pages expose their own og:url', async ({ page }) => {
  await page.goto('/en/work/rest-countries-api');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    /\/en\/work\/rest-countries-api$/,
  );
});

test('unknown and invalid routes return a titled 404', async ({ page }) => {
  const unknown = await page.goto('/en/does-not-exist');
  expect(unknown?.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);

  const invalid = await page.goto('/fr');
  expect(invalid?.status()).toBe(404);
  await expect(page).toHaveTitle(/Page not found/);
});

test('the 404 language link keeps the path', async ({ page }) => {
  const response = await page.goto('/es/no-existe');
  expect(response?.status()).toBe(404);

  await page.getByRole('link', { name: /english/i }).click();
  await expect(page).toHaveURL(/\/en\/no-existe$/);
  await expect(page.getByText('Nothing here. Yet.')).toBeVisible();
});

test('detail page starts at the top of the internal scroller', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toHaveAttribute(
    'data-hydrated',
    'true',
  );
  await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTo(0, 600));
  await page.getByRole('link', { name: /REST Countries API/ }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'REST Countries API' })).toBeVisible();
  const scrollTop = await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTop);
  expect(scrollTop).toBeLessThan(4);
});
