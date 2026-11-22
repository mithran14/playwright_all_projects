import { expect, Page } from "@playwright/test";

export class GooglePage {

  constructor(private readonly page: Page) {}

  async open(): Promise<void> {

    await this.page.goto("https://www.bing.com");

  }

  async enterKeyword(keyword: string): Promise<void> {

    await this.page.locator("#sb_form_q").fill(keyword);

  }

  async submitSearch(): Promise<void> {

    await this.page.locator("#sb_form_q").press("Enter");

  }

  async verifyResults(keyword: string): Promise<void> {

    await expect(this.page.locator("#b_results"))
      .toContainText(keyword, { timeout: 20000 });

  }

}