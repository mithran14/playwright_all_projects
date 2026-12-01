import { BrowserContext, Page, expect } from "@playwright/test";
import { PlaywrightWrapper } from "../utils/wrapper";
import { BASE_URL, DEFAULT_TIMEOUT } from "../config/config";
import { getCredentials } from "../config/credentials";
import { selectors } from "./selectors";

export class LoginPage extends PlaywrightWrapper {

    // Kept so the CRM/SFA page can log in again with the same user
    private username = "";
    private password = "";

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    public async loadLoginPage() {
        await this.navigateTo(BASE_URL);
    }

    public async enterUsername(username: string) {
        this.username = username;
        await this.fill(selectors.username, username, "Username");
    }

    public async enterPassword(password: string) {
        this.password = password;
        await this.fillSecret(selectors.password, password, "Password");
    }

    public async clickLogin() {
        await this.click(selectors.loginBtn, "Login button");
        await this.verifyVisible(selectors.crmsfaLink, "CRM/SFA link");
    }

    // No storage state: every scenario logs in with a fresh session
    public async login(role: string) {
        const { username, password } = getCredentials(role);
        await this.loadLoginPage();
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    public async clickCRMSFA() {
        await this.click(selectors.crmsfaLink, "CRM/SFA link");
        // The CRM/SFA hand-off sometimes lands on the "Opentaps CRMSFA Login" page; log in again there
        const leadsTab = this.page.locator(selectors.menuLink("Leads"));
        const crmsfaLoginBtn = this.page.locator(selectors.crmsfaLoginBtn);
        await leadsTab.or(crmsfaLoginBtn).first().waitFor({ state: 'visible', timeout: DEFAULT_TIMEOUT });
        if (await crmsfaLoginBtn.isVisible()) {
            await this.fill(selectors.crmsfaUsername, this.username, "CRMSFA Username");
            await this.fillSecret(selectors.crmsfaPassword, this.password, "CRMSFA Password");
            await this.click(selectors.crmsfaLoginBtn, "CRMSFA Login button");
        }
        await expect(leadsTab).toBeVisible({ timeout: DEFAULT_TIMEOUT });
    }
}
