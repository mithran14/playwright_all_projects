import { Page } from "@playwright/test";

export interface LeadDetails {
    companyName: string;
    firstName: string;
    lastName: string;
}

export class createLead {
    constructor(private readonly page: Page) {}

    async create(details: LeadDetails): Promise<void> {
        await this.page.locator("#createLeadForm_companyName").fill(details.companyName);
        await this.page.locator("#createLeadForm_firstName").fill(details.firstName);
        await this.page.locator("#createLeadForm_lastName").fill(details.lastName);
        await this.page.locator('#createLeadForm input[name="submitButton"]').click();
    }
}