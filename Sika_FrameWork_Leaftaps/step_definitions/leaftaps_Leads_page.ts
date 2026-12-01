import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../hooks/custom-world";
import { readCsvData, updateJsonData } from "../utils/data-reader";
import { LONG_STEP_TIMEOUT } from "../config/config";

When('Enter lead company name as {string}', async function (this: CustomWorld, company: string) {
    await this.leadPage.companyName(this.resolve(company));
});

When('Enter lead first name as {string}', async function (this: CustomWorld, firstName: string) {
    await this.leadPage.firstName(this.resolve(firstName));
});

When('Enter lead last name as {string}', async function (this: CustomWorld, lastName: string) {
    await this.leadPage.lastName(this.resolve(lastName));
});

When('Enter lead title as {string}', async function (this: CustomWorld, title: string) {
    await this.leadPage.title(this.resolve(title));
});

When('Enter lead phone number as {string}', async function (this: CustomWorld, phone: string) {
    await this.leadPage.phoneNumber(this.resolve(phone));
});

When('Enter lead email as {string}', async function (this: CustomWorld, email: string) {
    await this.leadPage.email(this.resolve(email));
});

When('Select lead source as {string}', async function (this: CustomWorld, source: string) {
    await this.leadPage.source(this.resolve(source));
});

When('Select lead industry as {string}', async function (this: CustomWorld, industry: string) {
    await this.leadPage.industry(this.resolve(industry));
});

When('Select lead ownership as {string}', async function (this: CustomWorld, ownership: string) {
    await this.leadPage.ownership(this.resolve(ownership));
});

When('Click on the Create Lead button', async function (this: CustomWorld) {
    await this.leadPage.clickCreateLead();
});

When('Save the lead id as {string}', async function (this: CustomWorld, key: string) {
    this.save(key, await this.leadPage.getLeadId());
});

// Precondition: creates a lead with the mandatory fields
When('Create a lead with company {string} first name {string} last name {string} and save the id as {string}',
    async function (this: CustomWorld, company: string, firstName: string, lastName: string, key: string) {
        const leadId = await this.leadPage.createLead(this.resolve(company), this.resolve(firstName), this.resolve(lastName));
        this.save(key, leadId);
    });

// One lead per CSV row; the last lead id is stored in test-data/leaddata.json
When('Create leads from CSV file {string}', { timeout: LONG_STEP_TIMEOUT }, async function (this: CustomWorld, fileName: string) {
    const rows = await readCsvData(this.resolve(fileName));
    for (const row of rows) {
        await this.homePage.clickTab("Leads");
        await this.homePage.clickShortcut("Create Lead");
        await this.leadPage.companyName(row.Company);
        await this.leadPage.firstName(row.FirstName);
        await this.leadPage.lastName(row.LastName);
        await this.leadPage.source(row.Source);
        await this.leadPage.industry(row.Industry);
        await this.leadPage.ownership(row.Ownership);
        await this.leadPage.clickCreateLead();
        await this.homePage.verifyPageTitle("View Lead");
        await this.leadPage.verifyFirstName(row.FirstName);
        updateJsonData("leaddata.json", { TC001: await this.leadPage.getLeadId() });
    }
});

When('Update lead company name as {string}', async function (this: CustomWorld, company: string) {
    await this.leadPage.updateCompanyName(this.resolve(company));
});

When('Update lead title as {string}', async function (this: CustomWorld, title: string) {
    await this.leadPage.updateTitle(this.resolve(title));
});

When('Click on the Delete link', async function (this: CustomWorld) {
    await this.leadPage.clickDelete();
});

When('Click on the Duplicate Lead link', async function (this: CustomWorld) {
    await this.leadPage.clickDuplicateLead();
});

Then('Verify the lead first name contains {string}', async function (this: CustomWorld, firstName: string) {
    await this.leadPage.verifyFirstName(this.resolve(firstName));
});

Then('Verify the lead company name contains {string}', async function (this: CustomWorld, company: string) {
    await this.leadPage.verifyCompanyName(this.resolve(company));
});

Then('Verify the lead title contains {string}', async function (this: CustomWorld, title: string) {
    await this.leadPage.verifyTitle(this.resolve(title));
});

Then('Verify the lead id {string} is different from {string}', function (this: CustomWorld, firstId: string, secondId: string) {
    expect(this.resolve(firstId)).not.toEqual(this.resolve(secondId));
});
