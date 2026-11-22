import {
  setWorldConstructor,
  World
} from "@cucumber/cucumber";
import {
  Browser,
  BrowserContext,
  Page
} from "@playwright/test";
import { GooglePage } from "../pages/GooglePage";

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  googlePage!: GooglePage;
}

setWorldConstructor(CustomWorld);
