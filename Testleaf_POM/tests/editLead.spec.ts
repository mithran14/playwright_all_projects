import { expect, test } from "@playwright/test";
import { createLead } from "../pages/createLead";
import { editLead } from "../pages/editLead";
import { home } from "../pages/home";
import { login } from "../pages/login";

test("edit a lead", async ({ page }) => {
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
        firstName: "BeforeEdit",
        lastName: "Lead",
    };
    const createLeadPage = new createLead(page);
    await createLeadPage

    const updatedLead = {
        companyName: "Testleaf POM Updated",
        firstName: "AfterEdit",
        lastName: "Lead",
    };
    const editLeadPage = new editLead(page);
    await editLeadPage.openEditForm();
    await editLeadPage.update(updatedLead);

    await expect(page.locator("#viewLead_companyName_sp")).toContainText(updatedLead.companyName);
    await expect(page.locator("#viewLead_firstName_sp")).toHaveText(updatedLead.firstName);
    await expect(page.locator("#viewLead_lastName_sp")).toHaveText(updatedLead.lastName);
});
