// ensure dashboard view has all the correct pieces on display
import { loginAsAdmin } from '../../helpers/auth';
import { test, expect } from '@playwright/test';

const url = 'https://service-desk-roan.vercel.app';

test.beforeEach(async ({ page }) => {
  await page.goto(url);
  await loginAsAdmin(page);
});

test('dashboard view when logged in as admin', async ({page})=>{
    await page.getByText('Dashboard').click()
    await expect(page.locator('.topbar-title')).toHaveText('Dashboard')
    await expect(page.getByText('Top Categories')).toBeVisible()
    await expect(page.getByText('Recent Tickets')).toBeVisible()
    await expect(page.getByText('By Priority (Open)')).toBeVisible()
})