import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../utils/wrapper";
import { createLogger } from "../utils/logger";
import { selectors } from "./selectors";

const logger = createLogger('leadPage');

export class LeadPage extends PlaywrightWrapper {
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    public async companyName(value: string) {
        await this.fill(selectors.leads.companyName, value, "Company Name")
    }

    public async firstName(value: string) {
        await this.fill(selectors.leads.firstName, value, "First Name")
    }

    public async lastName(value: string) {
        await this.fill(selectors.leads.lastName, value, "Last Name")
    }

    public async source(value: string) {
        await this.selectByLabel(selectors.leads.source, value)
    }

    public async industry(value: string) {
        await this.selectByLabel(selectors.leads.industry, value)
    }

    public async ownership(value: string) {
        await this.selectByLabel(selectors.leads.ownership, value)
    }

    public async title(value: string) {
        await this.fill(selectors.leads.title, value, "Title")
    }

    public async phoneNumber(value: string) {
        await this.fill(selectors.leads.phoneNumber, value, "Phone Number")
    }

    public async email(value: string) {
        await this.fill(selectors.leads.email, value, "Email")
    }

    public async clickCreateLead() {
        await this.click(selectors.leads.createLeadBtn, "Create Lead button")
    }

    // Precondition helper: Leads tab -> Create Lead with mandatory fields; returns the new Lead ID
    public async createLead(company: string, firstName: string, lastName: string): Promise<string> {
        await this.click(selectors.menuLink("Leads"), "Leads tab")
        await this.click(selectors.menuLink("Create Lead"), "Create Lead link")
        await this.companyName(company)
        await this.firstName(firstName)
        await this.lastName(lastName)
        await this.clickCreateLead()
        return await this.getLeadId()
    }

    // View Lead shows the company as "Testleaf (12176)"
    public async getLeadId(): Promise<string> {
        const leadId = await this.getIdFromText(selectors.leads.viewCompanyName)
        logger.info(`Lead ID: ${leadId}`);
        return leadId
    }

    public async verifyFirstName(expectedValue: string) {
        await this.verifyTextContains(selectors.leads.viewFirstName, expectedValue)
    }

    public async verifyCompanyName(expectedValue: string) {
        await this.verifyTextContains(selectors.leads.viewCompanyName, expectedValue)
    }

    public async verifyTitle(expectedValue: string) {
        await this.verifyTextContains(selectors.leads.viewTitle, expectedValue)
    }

    public async updateCompanyName(value: string) {
        await this.fill(selectors.leads.updateCompanyName, value, "Company Name")
    }

    public async updateTitle(value: string) {
        await this.fill(selectors.leads.updateTitle, value, "Title")
    }

    public async clickDelete() {
        await this.click(selectors.leads.deleteLink, "Delete link")
    }

    public async clickDuplicateLead() {
        await this.click(selectors.leads.duplicateLink, "Duplicate Lead link")
    }
}
