import { Locator, Page } from '@playwright/test';

export class ProductPage {
  private readonly page: Page;

  // Locators
  private readonly quantityField: Locator;
  private readonly addToCartButton: Locator;
  private readonly productPrice: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.quantityField = page.locator('#input-quantity');
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true });
    this.productPrice = page.getByRole('heading', { level: 2 });
  }

  /**
   * Checks whether the requested product details are displayed.
   * @param productName - Expected product name.
   * @returns Whether the product heading is visible.
   */
  async isProductDetailsDisplayed(productName: string): Promise<boolean> {
    return this.page.getByRole('heading', { name: productName, exact: true }).isVisible();
  }

  /**
   * Sets the quantity and adds the product to the cart.
   * @param quantity - Number of units to add.
   */
  async addToCart(quantity: number): Promise<void> {
    try {
      await this.quantityField.fill(String(quantity));
      await this.addToCartButton.click();
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  /**
   * Reads the displayed product price.
   * @returns The product price text.
   */
  async getPrice(): Promise<string> {
    return this.productPrice.innerText();
  }
}
