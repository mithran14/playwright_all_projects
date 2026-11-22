import {
  Given,
  When,
  Then
} from "@cucumber/cucumber";

import { CustomWorld } from "../support/world";
import { GooglePage } from "../pages/GooglePage";

Given(
  "I open the Bing homepage",
  async function (this: CustomWorld) {

    this.googlePage = new GooglePage(this.page);

    await this.googlePage.open();

  }
);

When(
  "I enter {string} into the search bar",
  async function (this: CustomWorld, keyword: string) {

    await this.googlePage.enterKeyword(keyword);

  }
);

When(
  "I submit the search",
  async function (this: CustomWorld) {

    await this.googlePage.submitSearch();

  }
);

Then(
  "I should see search results related to {string}",
  async function (this: CustomWorld, keyword: string) {

    await this.googlePage.verifyResults(keyword);

  }
);