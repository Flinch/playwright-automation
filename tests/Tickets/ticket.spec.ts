//ensure admins are able to create tickets
import { loginAsAdmin } from '../../helpers/auth';
import { test, expect } from '@playwright/test';
import { createTicket } from '../../helpers/createTicket';

const url = 'https://service-desk-roan.vercel.app';

test.beforeEach(async ({ page }) => {
  await page.goto(url);
  await loginAsAdmin(page);
});

test('admin can create ticket', async({page})=>{
    
    //create ticket
    const testData = await createTicket(page)

    //verify it
    await page.screenshot({ path: 'after-click.png', fullPage: true });
    await expect(page.getByText(testData.title)).toBeVisible();    
  
})

//ensure admin can delete tickets
test('admin can delete tickets', async({page})=>{

    //create ticket
    const testTicket = await createTicket(page)

    //delete it
    await page.getByRole('cell', {name:testTicket.title}).click()
    await page.getByRole('button', {name:"Delete Ticket"}).click()
    await page.getByTestId('confirm-delete').click();

    //verify it
    await expect(page.getByText('Ticket deleted')).toBeVisible()
    await expect(page.getByText(testTicket.title)).toHaveCount(0);

})

//ensure admin can assign tickets
test('admin can assign tickets', async ({page})=>{
  
  //create ticket 
  const testTicket = await createTicket(page)
  
  //access ticket
  await page.getByRole('cell', {name:testTicket.title}).click()

  //modify ticket
  await page.getByRole('button').filter({ hasText: /^$/ }).click();
  await page.getByRole('combobox').selectOption('u2');
  
  //verify it
  await expect(page.getByText('Bob Martinez')).toBeVisible();
})


//ensure admin cannot create ticket without required fields
test('cannot create ticket with empty fields', async({page})=>{
    //access modal
    await page.getByRole('button', {name: 'New Ticket'}).first().click()
    
    //now hit submit
    await page.getByRole('button', {name: 'Submit Ticket'}).click()

    //check for errors
    await expect(page.getByText('Title is required')).toBeVisible();
    await expect(page.getByText('Description is required')).toBeVisible();
})
