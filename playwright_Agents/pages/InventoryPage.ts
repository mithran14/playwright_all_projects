import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly productsLabel: Locator;
  readonly productDetailButtons: Locator;
  readonly menuButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.productsLabel = page.getByText('Products', { exact: true });
    this.productDetailButtons = page
      .getByRole('button', { name: /^View details for/ })
      .filter({ has: page.getByRole('img') });
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutButton.click();
  }
}
