
import { Page, BrowserContext } from '@playwright/test';
import { PlaywrightWrapper } from '../utils/wrapper';
import { selectors } from './selectors';

export class LoginPage extends PlaywrightWrapper {

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    async enterUsername(username: string): Promise<void> {
        await this.fill(
            this.page.locator(selectors.login.username),
            username
        );
    }

    async enterPassword(password: string): Promise<void> {
        await this.fill(
            this.page.locator(selectors.login.password),
            password
        );
    }

    async clickLogin(): Promise<void> {
        await this.click(
            this.page.locator(selectors.login.loginButton)
        );
    }

    async login(username: string, password: string): Promise<void> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

}
