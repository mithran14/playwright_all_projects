import { Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../hooks/custom-world";

When('Enter opportunity name as {string}', async function (this: CustomWorld, name: string) {
    await this.opportunityPage.opportunityName(this.resolve(name));
});

When('Enter opportunity account id as {string}', async function (this: CustomWorld, accountId: string) {
    await this.opportunityPage.accountId(this.resolve(accountId));
});

When('Enter opportunity contact id as {string}', async function (this: CustomWorld, contactId: string) {
    await this.opportunityPage.contactId(this.resolve(contactId));
});

When('Select opportunity stage as {string}', async function (this: CustomWorld, stage: string) {
    await this.opportunityPage.stage(this.resolve(stage));
});

When('Select opportunity type as {string}', async function (this: CustomWorld, type: string) {
    await this.opportunityPage.opportunityType(this.resolve(type));
});

When('Enter opportunity amount as {string}', async function (this: CustomWorld, amount: string) {
    await this.opportunityPage.amount(this.resolve(amount));
});

// Format: M/d/yy
When('Enter opportunity close date as {string}', async function (this: CustomWorld, closeDate: string) {
    await this.opportunityPage.closeDate(this.resolve(closeDate));
});

When('Enter opportunity description as {string}', async function (this: CustomWorld, description: string) {
    await this.opportunityPage.description(this.resolve(description));
});

When('Click on the Create Opportunity button', async function (this: CustomWorld) {
    await this.opportunityPage.clickCreateOpportunity();
});

// Precondition: creates an opportunity for an existing account
When('Create an opportunity named {string} for account {string} with amount {string} and close date {string}',
    async function (this: CustomWorld, name: string, accountId: string, amount: string, closeDate: string) {
        await this.opportunityPage.createOpportunity(
            this.resolve(name), this.resolve(accountId), this.resolve(amount), this.resolve(closeDate));
    });

When('Update opportunity name as {string}', async function (this: CustomWorld, name: string) {
    await this.opportunityPage.updateName(this.resolve(name));
});

When('Update opportunity stage as {string}', async function (this: CustomWorld, stage: string) {
    await this.opportunityPage.updateStage(this.resolve(stage));
});

When('Update opportunity amount as {string}', async function (this: CustomWorld, amount: string) {
    await this.opportunityPage.updateAmount(this.resolve(amount));
});

When('Update opportunity next step as {string}', async function (this: CustomWorld, nextStep: string) {
    await this.opportunityPage.updateNextStep(this.resolve(nextStep));
});

When('Enter opportunity change note as {string}', async function (this: CustomWorld, changeNote: string) {
    await this.opportunityPage.updateChangeNote(this.resolve(changeNote));
});

When('Search the opportunity by name {string}', async function (this: CustomWorld, name: string) {
    await this.opportunityPage.searchByName(this.resolve(name));
});

When('Open the opportunity {string} from the search results', async function (this: CustomWorld, name: string) {
    await this.opportunityPage.openOpportunityFromResult(this.resolve(name));
});

Then('Verify the opportunity name contains {string}', async function (this: CustomWorld, name: string) {
    await this.opportunityPage.verifyOpportunityName(this.resolve(name));
});

Then('Verify the opportunity account contains {string}', async function (this: CustomWorld, accountName: string) {
    await this.opportunityPage.verifyAccountName(this.resolve(accountName));
});

Then('Verify the opportunity stage contains {string}', async function (this: CustomWorld, stage: string) {
    await this.opportunityPage.verifyStage(this.resolve(stage));
});

Then('Verify the opportunity amount is {string}', async function (this: CustomWorld, amount: string) {
    await this.opportunityPage.verifyAmount(this.resolve(amount));
});

Then('Verify the opportunity next step contains {string}', async function (this: CustomWorld, nextStep: string) {
    await this.opportunityPage.verifyNextStep(this.resolve(nextStep));
});
