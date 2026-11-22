import { Page } from "@playwright/test";
import { login } from "./login";

export class home extends login{
    //constructor(private readonly page: Page) {}

    async openCrmSfa(): Promise<void> {
        await this.page.getByRole("link", { name: "CRM/SFA", exact: true }).click();
    }

    async openLeads(): Promise<void> {
        await this.page.getByRole("link", { name: "Leads", exact: true }).click();
    }

    async openCreateLead(): Promise<void> {
        await this.page.getByRole("link", { name: "Create Lead", exact: true }).click();
    }
}