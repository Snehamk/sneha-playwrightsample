import { test, expect } from '@playwright/test';

test('add employee test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForSelector('input[name="username"]');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('link', { name: 'Add Employee' }).click();

  await page.getByPlaceholder('First Name').fill('Sneha');
  await page.getByPlaceholder('Middle Name').fill('Kulkarni');
  await page.getByPlaceholder('Last Name').fill('Kar');
  
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible({ timeout: 20000 });
});
