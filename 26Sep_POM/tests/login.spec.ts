// spec: tests/leaftaps-login-test.plan.md

import { test, expect, type Page } from '@playwright/test';

const LOGIN_URL = 'https://leaftaps.com/opentaps/control/main';
const validUsername = process.env.LEAFTAPS_USERNAME;
const validPassword = process.env.LEAFTAPS_PASSWORD;

function requireValidCredentials() {
  test.skip(!validUsername || !validPassword, 'Set LEAFTAPS_USERNAME and LEAFTAPS_PASSWORD');
}

function loginFields(page: Page) {
  return {
    username: page.getByRole('textbox', { name: 'Username' }),
    password: page.getByRole('textbox', { name: 'Password' }),
    loginButton: page.getByRole('button', { name: 'Login' }),
  };
}

test.describe('Leaftaps Login Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
  });

  test('LP-01: Login page loads successfully', async ({ page }) => {
    await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform');
    await expect(page.getByRole('heading', { name: 'Leaftaps Login' })).toBeVisible();

    const { username, password, loginButton } = loginFields(page);
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeVisible();
  });

  test('LP-02/LP-09: Valid login navigates to the expected landing page', async ({ page }) => {
    requireValidCredentials();
    const { username, password, loginButton } = loginFields(page);

    await username.fill(validUsername!);
    await password.fill(validPassword!);
    await loginButton.click();

    await expect(page).toHaveURL(/\/opentaps\/control\/login(?:;jsessionid=[^/?#]+)?/);
    await expect(page.getByRole('heading', { name: 'Welcome Demo Sales Manager' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'CRM/SFA' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
  });

  test('LP-03/LP-10: Invalid username with valid password shows user-not-found error', async ({ page }) => {
    requireValidCredentials();
    const { username, password, loginButton } = loginFields(page);

    await username.fill('invalid_user');
    await password.fill(validPassword!);
    await loginButton.click();

    await expect(page.getByRole('heading', { name: 'Leaftaps Login' })).toBeVisible();
    await expect(page.getByText('The Following Errors Occurred:', { exact: true })).toBeVisible();
    await expect(page.getByText('following error occurred during login: User not found.', { exact: true })).toBeVisible();
  });

  test('LP-04/LP-10: Valid username with invalid password shows password error', async ({ page }) => {
    requireValidCredentials();
    const { username, password, loginButton } = loginFields(page);

    await username.fill(validUsername!);
    await password.fill('wrong_password');
    await loginButton.click();

    await expect(page.getByRole('heading', { name: 'Leaftaps Login' })).toBeVisible();
    await expect(page.getByText('following error occurred during login: Password incorrect.', { exact: true })).toBeVisible();
  });

  test('LP-05: Invalid username and password remains unsuccessful', async ({ page }) => {
    const { username, password, loginButton } = loginFields(page);

    await username.fill('invalid_user');
    await password.fill('wrong_password');
    await loginButton.click();

    await expect(page).toHaveURL(/\/opentaps\/control\/login(?:;jsessionid=[^/?#]+)?$/);
    await expect(page.getByRole('heading', { name: 'Leaftaps Login' })).toBeVisible();
    await expect(page.getByText('The Following Errors Occurred:', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).not.toBeVisible();
  });

  test('LP-06: Empty username and password show both required-field errors', async ({ page }) => {
    const { username, password, loginButton } = loginFields(page);

    await username.fill('');
    await password.fill('');
    await loginButton.click();

    await expect(page.getByText('username was empty reenter', { exact: true })).toBeVisible();
    await expect(page.getByText('password was empty reenter', { exact: true })).toBeVisible();
  });

  test('LP-07: Empty username with valid password shows username error', async ({ page }) => {
    requireValidCredentials();
    const { username, password, loginButton } = loginFields(page);

    await username.fill('');
    await password.fill(validPassword!);
    await loginButton.click();

    await expect(page.getByText('username was empty reenter', { exact: true })).toBeVisible();
  });

  test('LP-08: Valid username with empty password shows password error', async ({ page }) => {
    requireValidCredentials();
    const { username, password, loginButton } = loginFields(page);

    await username.fill(validUsername!);
    await password.fill('');
    await loginButton.click();

    await expect(page.getByText('password was empty reenter', { exact: true })).toBeVisible();
  });

  test('LP-11: Password field masks entered text', async ({ page }) => {
    requireValidCredentials();
    const password = page.getByRole('textbox', { name: 'Password' });

    await password.fill(validPassword!);

    await expect(password).toHaveAttribute('type', 'password');
    await expect(password).toHaveValue(validPassword!);
  });

  test('LP-12: Login form submits with Enter key', async ({ page }) => {
    requireValidCredentials();
    const { username, password } = loginFields(page);

    await username.fill(validUsername!);
    await password.fill('wrong_password');
    await password.press('Enter');

    await expect(page.getByRole('heading', { name: 'Leaftaps Login' })).toBeVisible();
    await expect(page.getByText('following error occurred during login: Password incorrect.', { exact: true })).toBeVisible();
  });
});
