
import { Page, BrowserContext } from '@playwright/test';

import { PlaywrightWrapper } from '../utils/wrapper';

import { selectors } from './selectors';

export class ViewLeadPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    async isEditButtonVisible(): Promise<boolean> {
        return await this.isVisible(
            this.page.locator(selectors.viewLead.editLink)
        );
    }

    async getCompanyName(): Promise<string> {
        return await this.getText(
            this.page.locator(selectors.viewLead.companyName)
        );
    }

}
