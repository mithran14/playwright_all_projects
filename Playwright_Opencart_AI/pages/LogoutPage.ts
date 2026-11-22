import { Locator, Page } from '@playwright/test';
import { HomePage } from './HomePage';

export class LogoutPage {
  private readonly page: Page;

  // Locators
  private readonly pageHeading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.pageHeading = page.getByRole('heading', { name: 'Account Logout', exact: true });
    this.continueLink = page.getByRole('link', { name: 'Continue', exact: true });
  }

  /**
   * Checks whether the logout confirmation page is displayed.
   * @returns Whether the logout heading is visible.
   */
  async isLogoutConfirmationDisplayed(): Promise<boolean> {
    return this.pageHeading.isVisible();
  }

  /**
   * Continues from the logout confirmation page.
   * @returns The home page object.
   */
  async continueToHomePage(): Promise<HomePage> {
    await this.continueLink.click();
    return new HomePage(this.page);
  }
}
