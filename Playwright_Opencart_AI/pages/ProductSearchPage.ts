import { Locator, Page } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class ProductSearchPage {
  private readonly page: Page;

  // Locators
  private readonly resultsHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.resultsHeading = page.getByRole('heading', {
      name: 'Products meeting the search criteria',
      exact: true,
    });
  }

  /**
   * Checks whether search results are displayed.
   * @returns Whether the results heading is visible.
   */
  async isSearchResultsDisplayed(): Promise<boolean> {
    return this.resultsHeading.isVisible();
  }

  /**
   * Checks whether a product appears in the search results.
   * @param productName - Expected product name.
   * @returns Whether the matching product heading is visible.
   */
  async isProductDisplayed(productName: string): Promise<boolean> {
    return this.page.getByRole('heading', { name: productName, exact: true }).isVisible();
  }

  /**
   * Opens a matching product from the search results.
   * @param productName - Product to open.
   * @returns The product details page object.
   */
  async openProduct(productName: string): Promise<ProductPage> {
    const productHeading = this.page.getByRole('heading', { name: productName, exact: true });
    await productHeading.getByRole('link', { name: productName, exact: true }).click();
    return new ProductPage(this.page);
  }
}
