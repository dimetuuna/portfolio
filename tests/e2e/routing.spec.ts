import { expect, test } from '@playwright/test';

test('redirects root to /en and sets lang', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1, name: 'Pablo Bermejo Pérez' })).toBeVisible();
});

test('serves /es with Spanish lang', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1, name: 'Pablo Bermejo Pérez' })).toBeVisible();
});

test('uses the inner scroll container, not the window', async ({ page }) => {
  await page.goto('/en');
  const metrics = await page.evaluate(() => {
    const root = document.querySelector('[data-testid="scroll-root"]') as HTMLDivElement;
    return {
      windowScroll: window.scrollY,
      overflow: getComputedStyle(root).overflowY,
      hasClouds: Boolean(document.querySelector('[data-testid="cloud-layer"]')),
    };
  });
  expect(metrics.windowScroll).toBe(0);
  expect(metrics.overflow).toBe('auto');
  expect(metrics.hasClouds).toBe(false);
});

test('returns 404 for invalid locale and slug', async ({ page }) => {
  const localeResponse = await page.goto('/fr');
  expect(localeResponse?.status()).toBe(404);
  await expect(page.getByText('Page not found')).toBeVisible();

  const slugResponse = await page.goto('/es/work/does-not-exist');
  expect(slugResponse?.status()).toBe(404);
  await expect(page.getByText('Página no encontrada')).toBeVisible();
});
