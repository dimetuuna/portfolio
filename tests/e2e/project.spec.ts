import { expect, test } from '@playwright/test';

test('opens a project, shows metadata and returns to work', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('link', { name: /FragWater/ }).first().click();
  await expect(page).toHaveURL('/en/work/fragwater');
  await expect(page.getByRole('heading', { level: 1, name: 'FragWater' })).toBeVisible();
  await expect(page.getByText('4 Weeks')).toBeVisible();
  await expect(page.getByText('UI/UX Design').first()).toBeVisible();

  await page.getByRole('link', { name: /Back/ }).click();
  await expect(page).toHaveURL('/en#work');
  await expect(page.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
});

test('project pages expose their own og:url', async ({ page }) => {
  await page.goto('/en/work/fragwater');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    'https://alexrivera.design/en/work/fragwater',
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

test('detail page starts at the top of the internal scroller', async ({ page }) => {
  await page.goto('/en');
  await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTo(0, 600));
  await page.getByRole('link', { name: /BloomCare/ }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'BloomCare' })).toBeVisible();
  const scrollTop = await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTop);
  expect(scrollTop).toBeLessThan(4);
});
