import { Given, When } from "@cucumber/cucumber";
import { CustomWorld } from "../hooks/custom-world";

// Single step login used by most features: login page -> CRM/SFA home
Given('Login to Leaftaps CRM as {string}', async function (this: CustomWorld, role: string) {
    await this.loginPage.login(this.resolve(role));
    await this.loginPage.clickCRMSFA();
});

// Step by step login, used by the sample features
Given('Load the Leaftaps login page', async function (this: CustomWorld) {
    await this.loginPage.loadLoginPage();
});

When('Enter the username as {string}', async function (this: CustomWorld, username: string) {
    await this.loginPage.enterUsername(this.resolve(username));
});

When('Enter the password as {string}', async function (this: CustomWorld, password: string) {
    await this.loginPage.enterPassword(this.resolve(password));
});

When('Click on the Login button', async function (this: CustomWorld) {
    await this.loginPage.clickLogin();
});

When('Click on CRMSFA link', async function (this: CustomWorld) {
    await this.loginPage.clickCRMSFA();
});
