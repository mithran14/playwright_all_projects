import { Page } from "@playwright/test";
import { LeadDetails } from "./createLead";

export class editLead {
    constructor(private readonly page: Page) {}

    async openEditForm(): Promise<void> {
        await this.page.getByRole("link", { name: "Edit", exact: true }).click();
    }

    async update(details: LeadDetails): Promise<void> {
        await this.page.locator("#updateLeadForm_companyName").fill(details.companyName);
        await this.page.locator("#updateLeadForm_firstName").fill(details.firstName);
        await this.page.locator("#updateLeadForm_lastName").fill(details.lastName);
        await this.page.locator('#updateLeadForm input[name="submitButton"]').click();
    }
}