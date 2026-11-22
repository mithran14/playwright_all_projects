
import { Page, BrowserContext } from '@playwright/test';

import { PlaywrightWrapper } from '../utils/wrapper';

import { selectors } from './selectors';

export class HomePage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    async clickCrmMenu(): Promise<void> {
        await this.click(
            this.page.locator(selectors.home.crmMenu)
        );
    }

}
