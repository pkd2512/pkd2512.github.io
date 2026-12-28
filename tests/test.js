import { expect, test } from '@playwright/test';

test('home page shows its heading', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Prasanta Kumar Dutta' })
  ).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  // The prerendered HTML must link its component CSS. When it doesn't, the
  // award logos render at full size and this strip is thousands of px tall.
  test('home page is styled', async ({ page }) => {
    await page.goto('/');
    const strip = await page.locator('#awards').boundingBox();
    expect(strip?.height).toBeLessThan(400);
  });
});
