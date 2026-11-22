import { expect, test } from "@playwright/test";
import { createLead } from "../pages/createLead";
import { home } from "../pages/home";
import { login } from "../pages/login";

test("create a lead", async ({ page }) => {
    const loginPage = new login(page);
    await loginPage.enterUrl("https://leaftaps.com/opentaps/control/login");
    await loginPage.enterUserName("democsr2");
    await loginPage.enterPassword("crmsfa");
    await loginPage.clickLogin();

    const homePage = new home(page);
    await homePage.openCrmSfa();
    await homePage.openLeads();
    await homePage.openCreateLead();

    const createdLead = {
        companyName: "Testleaf POM",
        firstName: "Create",
        lastName: "Lead",
    };
    
    const createLeadPage = new createLead(page);
    await createLeadPage.create(createdLead);

    await expect(page.locator("#viewLead_companyName_sp")).toContainText(createdLead.companyName);
    await expect(page.locator("#viewLead_firstName_sp")).toHaveText(createdLead.firstName);
    await expect(page.locator("#viewLead_lastName_sp")).toHaveText(createdLead.lastName);
});