import { Locator, Page } from '@playwright/test';
import { LogoutPage } from './LogoutPage';

export class AccountPage {
  private readonly page: Page;

  // Locators
  private readonly pageHeading: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.pageHeading = page.getByRole('main').getByRole('heading', { name: 'My Account', exact: true });
    this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
  }

  /**
   * Checks whether the authenticated account dashboard is displayed.
   * @returns Whether the account heading is visible.
   */
  async isAccountDashboardDisplayed(): Promise<boolean> {
    return this.pageHeading.isVisible();
  }

  /**
   * Checks whether the account navigation includes logout.
   * @returns Whether the logout link is visible.
   */
  async isLogoutOptionVisible(): Promise<boolean> {
    return this.logoutLink.isVisible();
  }

  /**
   * Opens the account logout confirmation page.
   * @returns The logout page object.
   */
  async openLogoutPage(): Promise<LogoutPage> {
    await this.logoutLink.click();
    return new LogoutPage(this.page);
  }
}
