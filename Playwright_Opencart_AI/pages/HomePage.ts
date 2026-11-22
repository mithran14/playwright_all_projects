import { Locator, Page } from '@playwright/test';
import { CartPage } from './CartPage';
import { LoginPage } from './LoginPage';
import { ProductSearchPage } from './ProductSearchPage';
import { RegisterPage } from './RegisterPage';

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly myAccountButton: Locator;
  private readonly registerLink: Locator;
  private readonly loginLink: Locator;
  private readonly searchBox: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly cartSummaryButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.myAccountButton = page.getByRole('button', { name: 'My Account' });
    this.registerLink = page.getByRole('link', { name: 'Register', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.shoppingCartLink = page.getByRole('link', { name: 'Shopping Cart', exact: true });
    this.cartSummaryButton = page.getByRole('button', { name: /\d+ item\(s\) - .+/ });
  }

  /**
   * Opens the registration page from the account menu.
   * @returns The registration page object.
   */
  async openRegisterPage(): Promise<RegisterPage> {
    await this.myAccountButton.click();
    await this.registerLink.click();
    return new RegisterPage(this.page);
  }

  /**
   * Opens the login page from the account menu.
   * @returns The login page object.
   */
  async openLoginPage(): Promise<LoginPage> {
    await this.myAccountButton.click();
    await this.loginLink.click();
    return new LoginPage(this.page);
  }

  /**
   * Opens the account menu without navigating away.
   */
  async openAccountMenu(): Promise<void> {
    await this.myAccountButton.click();
  }

  /**
   * Searches for a product from the store header.
   * @param productName - Product name or search phrase.
   * @returns The search results page object.
   */
  async searchProduct(productName: string): Promise<ProductSearchPage> {
    await this.searchBox.fill(productName);
    await this.searchBox.press('Enter');
    return new ProductSearchPage(this.page);
  }

  /**
   * Opens the shopping cart.
   * @returns The cart page object.
   */
  async openShoppingCart(): Promise<CartPage> {
    await this.shoppingCartLink.click();
    return new CartPage(this.page);
  }

  /**
   * Reads the current cart summary from the header.
   * @returns The visible item count and total.
   */
  async getCartSummary(): Promise<string> {
    return this.cartSummaryButton.innerText();
  }

  /**
   * Checks whether the account menu offers login.
   * @returns Whether the login option is visible.
   */
  async isLoginOptionVisible(): Promise<boolean> {
    return this.loginLink.isVisible();
  }
}
