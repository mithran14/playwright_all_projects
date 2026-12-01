import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../utils/wrapper";
import { selectors } from "./selectors";

export class OpportunityPage extends PlaywrightWrapper {
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    public async opportunityName(value: string) {
        await this.fill(selectors.opportunity.name, value, "Opportunity Name")
    }

    public async accountId(value: string) {
        await this.fill(selectors.opportunity.accountId, value, "Account")
    }

    public async contactId(value: string) {
        await this.fill(selectors.opportunity.contactId, value, "Contact")
    }

    public async stage(value: string) {
        await this.selectByLabel(selectors.opportunity.stage, value)
    }

    public async opportunityType(value: string) {
        await this.selectByLabel(selectors.opportunity.type, value)
    }

    public async amount(value: string) {
        await this.fill(selectors.opportunity.amount, value, "Estimated Amount")
    }

    // Format: M/d/yy
    public async closeDate(value: string) {
        await this.fill(selectors.opportunity.closeDate, value, "Estimated Close Date")
    }

    public async description(value: string) {
        await this.fill(selectors.opportunity.description, value, "Description")
    }

    public async clickCreateOpportunity() {
        await this.click(selectors.opportunity.createOpportunityBtn, "Create Opportunity button")
    }

    // Precondition helper: Opportunities tab -> Create Opportunity for an account
    public async createOpportunity(name: string, accountId: string, amount: string, closeDate: string) {
        await this.click(selectors.menuLink("Opportunities"), "Opportunities tab")
        await this.click(selectors.menuLink("Create Opportunity"), "Create Opportunity link")
        await this.opportunityName(name)
        await this.accountId(accountId)
        await this.amount(amount)
        await this.closeDate(closeDate)
        await this.clickCreateOpportunity()
        await this.verifyOpportunityName(name)
    }

    public async verifyOpportunityName(expectedValue: string) {
        await this.verifyTextContains(selectors.opportunity.viewName, expectedValue)
    }

    public async verifyAccountName(expectedValue: string) {
        await this.verifyTextContains(selectors.opportunity.viewAccount, expectedValue)
    }

    public async verifyStage(expectedValue: string) {
        await this.verifyTextContains(selectors.opportunity.viewStage, expectedValue)
    }

    // View shows the amount formatted, e.g. "$75,000.00"
    public async verifyAmount(expectedValue: string) {
        const formatted = Number(expectedValue).toLocaleString('en-US')
        await this.verifyTextContains(selectors.opportunity.viewAmount, formatted)
    }

    public async verifyNextStep(expectedValue: string) {
        await this.verifyTextContains(selectors.opportunity.viewNextStep, expectedValue)
    }

    public async updateName(value: string) {
        await this.fill(selectors.opportunity.updateName, value, "Opportunity Name")
    }

    public async updateStage(value: string) {
        await this.selectByLabel(selectors.opportunity.updateStage, value)
    }

    public async updateAmount(value: string) {
        await this.fill(selectors.opportunity.updateAmount, value, "Estimated Amount")
    }

    public async updateNextStep(value: string) {
        await this.fill(selectors.opportunity.updateNextStep, value, "Next Step")
    }

    // Change Note is a required field of the Edit Opportunity form
    public async updateChangeNote(value: string) {
        await this.fill(selectors.opportunity.updateChangeNote, value, "Change Note")
    }

    // Find Opportunities has no ID field, so search by name
    public async searchByName(name: string) {
        await this.fill(selectors.opportunity.findName, name, "Opportunity Name")
        await this.click(selectors.record.findBtn("Find Opportunities"), "Find Opportunities button")
    }

    public async openOpportunityFromResult(name: string) {
        await this.click(selectors.opportunity.resultName(name), name)
    }
}
