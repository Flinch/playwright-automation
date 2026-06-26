import { test, expect } from '@playwright/test';

test("login page has title", async ({page})=>{
  await page.goto('https://service-desk-roan.vercel.app');
  await expect(page.getByRole('button', {name: 'Sign in'})).toBeVisible()
})

test('user can login with valid credentials', async ({page})=>{
  await page.goto('');
  await page.getByRole('textbox', {name: 'Enter your username'}).fill('Carol')
  await page.getByRole('textbox', {name: 'Enter your password'}).fill('admin')
  await page.getByRole('button', {name: 'Sign in'}).click()
  
  await expect(page.locator('.sidebar-user-name')).toHaveText('Carol Kim')
})

test('user cannot login with invalid credentials', async ({page})=>{
  await page.goto('');
  await page.getByRole('textbox', {name: 'Enter your username'}).fill('Carol')
  await page.getByRole('textbox', {name: 'Enter your password'}).fill('employee')
  await page.getByRole('button', {name: 'Sign in'}).click()
  
  await expect(page.getByText("Invalid username or password. Please try again."))
})

//login test with invlaid credentials

//login test with valid credentials 