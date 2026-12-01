import { Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../hooks/custom-world";

When('Enter account name as {string}', async function (this: CustomWorld, accountName: string) {
    await this.accountPage.accountName(this.resolve(accountName));
});

When('Enter account description as {string}', async function (this: CustomWorld, description: string) {
    await this.accountPage.description(this.resolve(description));
});

When('Enter number of employees as {string}', async function (this: CustomWorld, count: string) {
    await this.accountPage.numberOfEmployees(this.resolve(count));
});

When('Enter site name as {string}', async function (this: CustomWorld, siteName: string) {
    await this.accountPage.siteName(this.resolve(siteName));
});

When('Select account industry as {string}', async function (this: CustomWorld, industry: string) {
    await this.accountPage.industry(this.resolve(industry));
});

When('Select account ownership as {string}', async function (this: CustomWorld, ownership: string) {
    await this.accountPage.ownership(this.resolve(ownership));
});

When('Click on the Create Account button', async function (this: CustomWorld) {
    await this.accountPage.clickCreateAccount();
});

When('Click on the Save button', async function (this: CustomWorld) {
    await this.accountPage.clickSave();
});

When('Click on the Deactivate Account link', async function (this: CustomWorld) {
    await this.accountPage.clickDeactivate();
});

When('Save the id of account {string} as {string}', async function (this: CustomWorld, accountName: string, key: string) {
    this.save(key, await this.accountPage.getAccountId(this.resolve(accountName)));
});

// Precondition: creates an account with the mandatory field
When('Create an account named {string} and save the id as {string}', async function (this: CustomWorld, accountName: string, key: string) {
    this.save(key, await this.accountPage.createAccount(this.resolve(accountName)));
});

Then('Verify the account {string} is displayed', async function (this: CustomWorld, accountName: string) {
    await this.accountPage.verifyAccountName(this.resolve(accountName));
});
