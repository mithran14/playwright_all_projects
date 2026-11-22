import { Locator, Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly pageHeading: Locator;
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;
  private readonly warningMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.pageHeading = page.getByRole('heading', { name: 'Returning Customer', exact: true });
    this.emailField = page.getByRole('textbox', { name: 'E-Mail Address' });
    this.passwordField = page.getByRole('textbox', { name: 'Password', exact: true });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.warningMessage = page.getByText(
      'Warning: No match for E-Mail Address and/or Password.',
      { exact: false },
    );
  }

  /**
   * Checks whether the login form is displayed.
   * @returns Whether the returning-customer heading is visible.
   */
  async isLoginPageDisplayed(): Promise<boolean> {
    return this.pageHeading.isVisible();
  }

  /**
   * Submits the customer login form.
   * @param email - Customer email, including an empty value when required by test data.
   * @param password - Customer password, including an empty value when required by test data.
   */
  async login(email: string, password: string): Promise<void> {
    try {
      await this.emailField.fill(email);
      await this.passwordField.fill(password);
      await this.loginButton.click();
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  /**
   * Checks whether the store displays the invalid-login warning.
   * @returns Whether the warning text is visible.
   */
  async isInvalidLoginWarningDisplayed(): Promise<boolean> {
    return this.warningMessage.isVisible();
  }
}
