import { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.pageHeading = page.getByRole('heading', { name: /^Shopping Cart/ });
  }

  /**
   * Checks whether the shopping cart page is displayed.
   * @returns Whether the cart heading is visible.
   */
  async isCartPageDisplayed(): Promise<boolean> {
    return this.pageHeading.isVisible();
  }

  /**
   * Checks whether a product is present in the cart.
   * @param productName - Expected product name.
   * @returns Whether a matching product row is visible.
   */
  async isProductInCart(productName: string): Promise<boolean> {
    return this.productRow(productName).isVisible();
  }

  /**
   * Reads the quantity of a product in the cart.
   * @param productName - Product row to read.
   * @returns The quantity shown in the cart.
   */
  async getProductQuantity(productName: string): Promise<string> {
    return this.productRow(productName).getByRole('textbox').inputValue();
  }

  /**
   * Reads the unit price of a product in the cart.
   * @param productName - Product row to read.
   * @returns The displayed unit price.
   */
  async getProductUnitPrice(productName: string): Promise<string> {
    return this.productRow(productName).getByRole('cell').nth(3).innerText();
  }

  /**
   * Reads the cart total.
   * @returns The displayed total value.
   */
  async getCartTotal(): Promise<string> {
    return this.page
      .getByRole('row')
      .filter({ hasText: 'Total' })
      .last()
      .getByRole('cell')
      .last()
      .innerText();
  }

  private productRow(productName: string): Locator {
    return this.page.getByRole('row').filter({ hasText: productName });
  }
}
