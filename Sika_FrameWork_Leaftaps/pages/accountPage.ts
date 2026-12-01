import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../utils/wrapper";
import { createLogger } from "../utils/logger";
import { selectors } from "./selectors";

const logger = createLogger('accountPage');

export class AccountPage extends PlaywrightWrapper {
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    // Used on both Create and Edit Account (same field ids)
    public async accountName(value: string) {
        await this.fill(selectors.accounts.accountName, value, "Account Name")
    }

    public async description(value: string) {
        await this.fill(selectors.accounts.description, value, "Description")
    }

    public async industry(value: string) {
        await this.selectByLabel(selectors.accounts.industry, value)
    }

    public async ownership(value: string) {
        await this.selectByLabel(selectors.accounts.ownership, value)
    }

    public async numberOfEmployees(value: string) {
        await this.fill(selectors.accounts.numberOfEmployees, value, "Number of Employees")
    }

    public async siteName(value: string) {
        await this.fill(selectors.accounts.siteName, value, "Site Name")
    }

    public async clickCreateAccount() {
        await this.click(selectors.accounts.createAccountBtn, "Create Account button")
    }

    // Precondition helper: Accounts tab -> Create Account with mandatory fields; returns the new Account ID
    public async createAccount(name: string): Promise<string> {
        await this.click(selectors.menuLink("Accounts"), "Accounts tab")
        await this.click(selectors.menuLink("Create Account"), "Create Account link")
        await this.accountName(name)
        await this.clickCreateAccount()
        return await this.getAccountId(name)
    }

    // Account Details shows the name as "Name  (12227)"
    public async getAccountId(name: string): Promise<string> {
        const accountId = await this.getIdFromText(selectors.accounts.viewAccountName(name))
        logger.info(`Account ID: ${accountId}`);
        return accountId
    }

    public async verifyAccountName(expectedValue: string) {
        await this.verifyVisible(selectors.accounts.viewAccountName(expectedValue), `Account ${expectedValue}`)
    }

    public async clickSave() {
        await this.click(selectors.accounts.saveBtn, "Save button")
    }

    public async clickDeactivate() {
        await this.clickAndAcceptDialog(selectors.accounts.deactivateLink, "Deactivate Account link")
    }
}
