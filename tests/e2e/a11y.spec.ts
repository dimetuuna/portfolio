import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 5000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const path of ['/en', '/es', '/en/work/rest-countries-api']) {
  test(`has no serious axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((violation) =>
      ['critical', 'serious'].includes(violation.impact ?? ''),
    );
    expect(serious).toEqual([]);
  });
}

test('skip link and keyboard navigation work', async ({ page }) => {
  await page.goto('/en');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: /Skip to content/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await expect(page.locator('#main')).toBeVisible();
});

test('dark CTA has a visible ink focus ring', async ({ page }) => {
  await page.goto('/en');
  const cta = page.getByRole('link', { name: /Let's work together/ }).first();
  await cta.focus();
  await expect(cta).toHaveCSS('outline-color', 'rgb(10, 9, 9)');
});

test('footer and filter targets meet the 44px minimum', async ({ page }) => {
  await page.goto('/en');
  const tooSmall = await page.evaluate(() => {
    const nodes = Array.from(
      document.querySelectorAll('footer a, [role="group"] a, [role="group"] button'),
    );
    return nodes
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return { text: element.textContent?.trim().slice(0, 24), width: rect.width, height: rect.height };
      })
      .filter((item) => item.width < 44 || item.height < 44);
  });
  expect(tooSmall).toEqual([]);
});
