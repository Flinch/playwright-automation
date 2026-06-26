//ensure ticket search funtionality works
import { loginAsAdmin } from '../../helpers/auth';
import { test, expect } from '@playwright/test';
import { createTicket } from '../../helpers/createTicket';


const url = 'https://service-desk-roan.vercel.app';

test.beforeEach(async ({ page }) => {
  await page.goto(url);
  await loginAsAdmin(page);
});


test('ensure admin can search for ticket', async({page})=>{
    const testTicket = await createTicket(page)
    await page.getByRole('textbox', {name:'Search tickets'}).fill(testTicket.title)

    //verify
    await expect(page.getByRole('cell', {name:testTicket.title})).toBeVisible()

})