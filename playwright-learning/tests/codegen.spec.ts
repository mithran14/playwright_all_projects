import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Books' }).first().click();
  await expect(page.locator('body')).toContainText('Filter by price');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('textbox', { name: 'First name:' }).fill('Mari');
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Vignesh');
  await expect(page.getByRole('textbox', { name: 'First name:' })).toHaveValue('Mari');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.getByText('Email is required.')).toBeVisible();
});