//test ticket lifecycle progression: Open → In Progress → Waiting on Customer → Resolved → Closed

import { loginAsAdmin } from '../../helpers/auth';
import { test, expect } from '@playwright/test';
import { createTicket } from '../../helpers/createTicket';

const url = 'https://service-desk-roan.vercel.app';

test.beforeEach(async ({ page }) => {
  await page.goto(url);
  await loginAsAdmin(page);
});

test('ticket lifecyle works as expected', async({page})=>{
    
    const testTicket = await createTicket(page)
    await page.getByRole('cell', {name:testTicket.title}).click()

    await page.getByRole('button', { name: 'Move to: In Progress' }).click();
    await expect(page.getByRole('button', { name: 'Move to: Waiting on Customer' })).toBeVisible()

    await page.getByRole('button', { name: 'Move to: Waiting on Customer' }).click();
    await expect(page.getByRole('button', { name: 'Move to: Resolved' })).toBeVisible()

    await page.getByRole('button', { name: 'Move to: Resolved' }).click();
    await expect(page.getByRole('button', { name: 'Move to: Closed' })).toBeVisible()

    await page.getByRole('button', { name: 'Move to: Closed' }).click();
    await expect(page.getByText('5', {exact: true})).toBeVisible()


})