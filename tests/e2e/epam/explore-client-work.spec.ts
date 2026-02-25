import { test, expect } from '@playwright/test';

test.describe('EPAM - Explore Client Work', () => {
  test('Services -> Explore Our Client Work shows Client Work text', async ({ page }) => {
    const BASE_URL = process.env.BASE_URL || 'https://www.epam.com';

    await test.step('Go to EPAM home page', async () => {
      await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    });

    await test.step('Open Services from header', async () => {
      const services = page.getByRole('link', { name: /Services/i }).first();
      await expect(services).toBeVisible({ timeout: 10000 });
      await services.click();
      await page.waitForLoadState('networkidle');
    });

    await test.step('Click Explore Our Client Work', async () => {
      const explore = page.locator('a', { hasText: /Explore Our Client Work|Client Work/i }).first();
      await expect(explore).toBeVisible({ timeout: 10000 });
      await explore.click();
      await page.waitForLoadState('networkidle');
    });

    await test.step('Verify Client Work text is visible', async () => {
      const clientWork = page.getByText(/Client Work/i).first();
      await expect(clientWork).toBeVisible({ timeout: 15000 });
    });
  });
});
