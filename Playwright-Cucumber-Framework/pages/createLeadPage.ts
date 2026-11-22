
import { Page, BrowserContext } from '@playwright/test';

import { PlaywrightWrapper } from '../utils/wrapper';

import { selectors } from './selectors';

export class CreateLeadPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    async enterCompanyName(companyName: string): Promise<void> {
        await this.fill(
            this.page.locator(selectors.createLead.companyName),
            companyName
        );
    }

    async enterFirstName(firstName: string): Promise<void> {
        await this.fill(
            this.page.locator(selectors.createLead.firstName),
            firstName
        );
    }

    async enterLastName(lastName: string): Promise<void> {
        await this.fill(
            this.page.locator(selectors.createLead.lastName),
            lastName
        );
    }

    async clickCreateLead(): Promise<void> {
        await this.click(
            this.page.locator(selectors.createLead.createButton)
        );
    }

    async createLead(companyName: string,firstName: string,lastName: string): Promise<void> {

        await this.enterCompanyName(companyName);
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.clickCreateLead();
    }

}
