
import { Page, BrowserContext } from '@playwright/test';

import { PlaywrightWrapper } from '../utils/wrapper';

import { selectors } from './selectors';

export class LeadsPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    async clickLeads(): Promise<void> {
        await this.click(
            selectors.leads.leadsLink(this.page)
        );
    }

    async clickCreateLead(): Promise<void> {
        await this.click(
            selectors.leads.createLeadLink(this.page)
        );
    }

    async navigateToCreateLead(): Promise<void> {
        await this.clickLeads();
        await this.clickCreateLead();
    }

}
