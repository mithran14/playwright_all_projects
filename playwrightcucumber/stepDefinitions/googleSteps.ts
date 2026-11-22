import {
  Given,
  When,
  Then,
  Before,
  After
} from "@cucumber/cucumber";

import {
  chromium,
  Browser,
  Page,
  expect
} from "@playwright/test";

let browser: Browser;
let page: Page;

// Before hook
Before(async function () {
  browser = await chromium.launch({
    headless: false
  });

  page = await browser.newPage();
});

// Step 1: Open Google homepage
Given("I open the Google homepage", async function () {
  await page.goto("https://www.google.com");
});

// Step 2: Enter Playwright into search bar
When(
  "I enter {string} into the search bar",
  async function (keyword: string) {
    await page.locator('textarea[name="q"]').fill(keyword);
  }
);

// Step 3: Click Search button
When("I click the Search button", async function () {
  await page.keyboard.press("Enter");
});

// Step 4: Verify search results
Then(
  "I should see search results related to {string}",
  async function (keyword: string) {
    await expect(page.locator("#search")).toContainText(keyword);
  }
);

// After hook
After(async function () {
  await browser.close();
});