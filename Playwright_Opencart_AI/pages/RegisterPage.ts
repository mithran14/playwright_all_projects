import { Locator, Page } from '@playwright/test';
import { AccountPage } from './AccountPage';

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly pageHeading: Locator;
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly privacyPolicyCheckbox: Locator;
  private readonly continueButton: Locator;
  private readonly accountCreatedHeading: Locator;
  private readonly accountContinueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.pageHeading = page.getByRole('heading', { name: 'Register Account', exact: true });
    this.firstNameField = page.getByPlaceholder('First Name');
    this.lastNameField = page.getByPlaceholder('Last Name');
    this.emailField = page.getByPlaceholder('E-Mail');
    this.passwordField = page.getByPlaceholder('Password');
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.accountCreatedHeading = page.getByRole('heading', {
      name: 'Your Account Has Been Created!',
      exact: true,
    });
    this.accountContinueLink = page.getByRole('link', { name: 'Continue', exact: true });
  }

  /**
   * Checks whether the registration form is displayed.
   * @returns Whether the registration heading is visible.
   */
  async isRegisterPageDisplayed(): Promise<boolean> {
    return this.pageHeading.isVisible();
  }

  /**
   * Completes the registration form fields available in the store.
   * @param firstName - Customer first name.
   * @param lastName - Customer last name.
   * @param email - Unique customer email.
   * @param password - Customer password.
   */
  async completeRegistration(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ): Promise<void> {
    try {
      await this.firstNameField.fill(firstName);
      await this.lastNameField.fill(lastName);
      await this.emailField.fill(email);
      await this.passwordField.fill(password);
      await this.privacyPolicyCheckbox.check();
      await this.continueButton.click();
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  /**
   * Checks whether the account-created confirmation is displayed.
   * @returns Whether the confirmation heading is visible.
   */
  async isAccountCreatedConfirmationDisplayed(): Promise<boolean> {
    return this.accountCreatedHeading.isVisible();
  }

  /**
   * Continues from the registration confirmation to the account area.
   * @returns The account page object.
   */
  async continueToAccountPage(): Promise<AccountPage> {
    await this.accountContinueLink.click();
    return new AccountPage(this.page);
  }
}
