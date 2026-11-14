import { expect, test } from '@playwright/test';

const widths = [320, 390, 768, 1024, 1440, 1920];

for (const width of widths) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/es');
    const metrics = await page.evaluate(() => {
      const root = document.querySelector('[data-testid="scroll-root"]') as HTMLElement;
      return {
        rootScroll: root.scrollWidth,
        rootClient: root.clientWidth,
        docScroll: document.documentElement.scrollWidth,
        window: window.innerWidth,
      };
    });
    expect(metrics.rootScroll).toBeLessThanOrEqual(metrics.rootClient + 1);
    expect(metrics.docScroll).toBeLessThanOrEqual(metrics.window + 1);
  });
}

test('mobile menu and contact CTA are reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  await page.getByRole('button', { name: /Menu/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  const root = page.locator('[data-testid="scroll-root"]');
  await root.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(page.getByRole('link', { name: /Contact Me/ })).toBeVisible();
});

test('locale switch preserves the project detail route', async ({ page }) => {
  await page.goto('/en/work/fragwater');
  await page.getByRole('link', { name: 'ES' }).click();
  await expect(page).toHaveURL('/es/work/fragwater');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1, name: 'FragWater' })).toBeVisible();
});
