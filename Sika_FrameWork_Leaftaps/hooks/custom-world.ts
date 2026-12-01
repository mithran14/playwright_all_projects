/**
 * This file defines the CustomWorld class which extends Cucumber's World
 * Cucumber creates one CustomWorld per scenario; inside a step it is "this"
 */

// Import World from Cucumber for extension
import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
// Import Playwright types for browser automation
import { Browser, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
import { LeadPage } from '../pages/leadPage';
import { AccountPage } from '../pages/accountPage';
import { ContactPage } from '../pages/contactPage';
import { OpportunityPage } from '../pages/opportunityPage';

/**
 * Custom parameters passed to the test through worldParameters in cucumber.js
 */
export interface WorldParameters {
    /**
     * Specifies which browser to use for the test
     * Examples: "chrome", "firefox", "webkit", "msedge"
     */
    browser?: string;
}

/**
 * CustomWorld class - extends the base Cucumber World
 * Holds the browser objects, the page objects and the test data of one scenario
 */
export class CustomWorld extends World<WorldParameters> {
    /**
     * The Playwright Browser instance
     * Set to null initially and instantiated in Before hook
     */
    browser: Browser | null = null;

    /**
     * The Playwright BrowserContext instance
     * Represents an isolated browser context with its own cache, cookies, etc.
     */
    context: BrowserContext | null = null;

    /**
     * The Playwright Page instance
     * Represents a single tab or window within the browser
     */
    page: Page | null = null;

    /**
     * The name of the current test/scenario
     * Used for naming artifacts like screenshots, videos, and traces
     */
    testName = '';

    /**
     * The timestamp when the test started
     * Used to calculate test duration
     */
    startTime = new Date();

    /**
     * Values shared between the steps of one scenario (generated data, record ids...)
     * Feature files read them back as ${key}
     */
    testData: Record<string, string> = {};

    // Page objects, created in the Before hook once the page exists
    loginPage!: LoginPage;
    homePage!: HomePage;
    leadPage!: LeadPage;
    accountPage!: AccountPage;
    contactPage!: ContactPage;
    opportunityPage!: OpportunityPage;

    constructor(options: IWorldOptions<WorldParameters>) {
        super(options);
    }

    initPages(page: Page, context: BrowserContext) {
        this.loginPage = new LoginPage(page, context);
        this.homePage = new HomePage(page, context);
        this.leadPage = new LeadPage(page, context);
        this.accountPage = new AccountPage(page, context);
        this.contactPage = new ContactPage(page, context);
        this.opportunityPage = new OpportunityPage(page, context);
    }

    /**
     * Save a value for later steps of this scenario
     */
    save(key: string, value: string) {
        this.testData[key] = value;
    }

    /**
     * Replace every ${key} in a step value with the saved test data
     * e.g. "${accountName} Upd" -> "Matrix Pixel 12345 Upd"
     */
    resolve(value: string): string {
        return value.replace(/\$\{([\w.]+)\}/g, (_, key: string) => {
            if (!(key in this.testData)) {
                throw new Error(`Test data "${key}" is not set. Saved keys: ${Object.keys(this.testData).join(', ') || 'none'}`);
            }
            return this.testData[key];
        });
    }
}

setWorldConstructor(CustomWorld);
