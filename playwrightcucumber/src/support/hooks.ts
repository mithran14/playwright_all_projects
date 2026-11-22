import {
  Before,
  After,
  Status,
  setDefaultTimeout
} from "@cucumber/cucumber";

import { chromium } from "@playwright/test";
import { CustomWorld } from "./world";

// Increase timeout to 60 seconds
setDefaultTimeout(60000);

Before(async function (this: CustomWorld) {

  const headless = process.env.HEADLESS !== "false";

  this.browser = await chromium.launch({
    headless
  });

  this.context = await this.browser.newContext();

  this.page = await this.context.newPage();

});

After(async function (this: CustomWorld, scenario) {

  if (scenario.result?.status === Status.FAILED && this.page) {

    const screenshot = await this.page.screenshot({
      fullPage: true
    });

    await this.attach(screenshot, "image/png");

  }

  await this.context?.close();
  await this.browser?.close();

});