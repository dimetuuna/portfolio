const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
  await page.goto('http://localhost:3073/en/work/rest-countries-api');
  await page.waitForTimeout(1200);
  const link = page.locator('a[href*="/work/multi-step-form"]').last();
  await link.scrollIntoViewIfNeeded();
  const box = await link.boundingBox();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2);
  await page.waitForTimeout(500);
  const info = await page.evaluate(() => {
    const p = document.querySelector('a[href*="/work/multi-step-form"] span[aria-hidden="true"]');
    const cs = p ? getComputedStyle(p) : null;
    return { found: !!p, display: cs?.display, opacity: cs?.opacity, left: p?.style.left, top: p?.style.top, transform: cs?.transform };
  });
  console.log(info);
  await page.screenshot({ path: 'C:/Users/Pablo/AppData/Local/Temp/opencode/hover-test.png' });
  await browser.close();
})();
