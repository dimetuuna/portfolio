import { expect, test } from '@playwright/test';

test('nav gains its scrolled state and clouds parallax', async ({ page }) => {
  await page.goto('/en');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav).toHaveAttribute('data-hydrated', 'true');
  await expect(nav).toHaveAttribute('data-scrolled', 'false');

  const before = await page
    .getByTestId('cloud-parallax')
    .evaluate((element) => getComputedStyle(element).transform);

  await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTo(0, 500));
  await expect(nav).toHaveAttribute('data-scrolled', 'true');

  const after = await page
    .getByTestId('cloud-parallax')
    .evaluate((element) => getComputedStyle(element).transform);

  expect(after).not.toBe(before);
  await expect(page.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
});

test('reduced motion keeps all content visible', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'reduced motion emulation is chromium-only here');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1, name: 'Pablo Bermejo Pérez' })).toBeVisible();
  await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(page.getByRole('heading', { level: 2, name: /Have a web or an app in mind/i })).toBeVisible();
  const revealAnimation = await page
    .locator('.reveal')
    .first()
    .evaluate((element) => getComputedStyle(element).animationName);
  expect(revealAnimation).toBe('none');
});
