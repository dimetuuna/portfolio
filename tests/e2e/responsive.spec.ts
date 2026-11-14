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

test('mobile menu is viewport-fixed, dismisses and is reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  await expect(page.getByRole('navigation', { name: 'Primary' })).toHaveAttribute(
    'data-hydrated',
    'true',
  );

  await page.getByRole('button', { name: /Menu/ }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  expect(await dialog.boundingBox()).toMatchObject({ x: 0, y: 0, width: 390, height: 844 });
  await expect(dialog.getByRole('button', { name: /Close/ })).toBeVisible();
  await expect(dialog.getByRole('link', { name: /Let's Talk/ })).toBeVisible();

  await page.getByRole('link', { name: /Work/ }).click();
  await expect(dialog).toBeHidden();

  const root = page.locator('[data-testid="scroll-root"]');
  await root.evaluate((el) => el.scrollTo(0, 900));
  await page.getByRole('button', { name: /Menu/ }).click();
  expect(await page.getByRole('dialog').boundingBox()).toMatchObject({
    x: 0,
    y: 0,
    width: 390,
    height: 844,
  });
  await page.keyboard.press('Escape');

  await root.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(page.getByRole('link', { name: /Email me/ })).toBeVisible();
});

test('locale switch preserves the project route in both directions', async ({ page }) => {
  await page.goto('/en/work/rest-countries-api');
  await page.getByRole('link', { name: 'ES', exact: true }).click();
  await expect(page).toHaveURL('/es/work/rest-countries-api');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1, name: 'REST Countries API' })).toBeVisible();

  await page.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL('/en/work/rest-countries-api');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1, name: 'REST Countries API' })).toBeVisible();
});
