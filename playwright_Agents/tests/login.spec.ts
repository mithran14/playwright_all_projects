import { expect, test } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Core shopping operations', () => {
  test('Sign in with valid credentials and reject invalid credentials', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Inspect the login form and documented demo credentials.
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.acceptedUsernamesHeading).toBeVisible();
    await expect(loginPage.acceptedStandardUsername).toBeVisible();
    await expect(loginPage.passwordHint).toBeVisible();

    // 2. Submit the login form with both fields empty.
    await loginPage.submit();
    await expect(loginPage.errorAlert).toContainText('Username is required');

    // 3. Reject an unknown username and password.
    await loginPage.login('invalid_user', 'wrong_password');
    await expect(loginPage.errorAlert).toContainText(
      'Username and password do not match any user in this service',
    );

    // 4. Sign in with the valid demo credentials.
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.productsLabel).toBeVisible();
    await expect(inventoryPage.productDetailButtons).toHaveCount(6);

    // 5. Log out from the navigation menu.
    await inventoryPage.logout();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
