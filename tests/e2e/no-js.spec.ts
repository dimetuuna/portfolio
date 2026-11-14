import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('server-rendered content is visible without JavaScript', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1, name: 'Pablo Bermejo Pérez' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
});
