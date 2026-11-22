import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';

import { Browser, BrowserContext, Page, chromium, firefox, webkit } from '@playwright/test';

import { config } from '../config/config';

import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
import { LeadsPage } from '../pages/leadPage';
import { CreateLeadPage } from '../pages/createLeadPage';
import { ViewLeadPage } from '../pages/viewLeadPage';


export class CustomWorld extends World {

    // Browser objects
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;

    // Page Object instances
    loginPage!: LoginPage;
    homePage!: HomePage;
    leadsPage!: LeadsPage;
    createLeadPage!: CreateLeadPage;
    viewLeadPage!: ViewLeadPage;


    constructor(options: IWorldOptions) {
        super(options);
    }


    async launchBrowser(): Promise<void> {

        // Select browser based on config
        const browserType =
            config.browser === 'firefox' ? firefox :
            config.browser === 'webkit' ? webkit : chromium;

        // Launch browser
        this.browser = await browserType.launch({headless: config.headless});

        // Create browser context
        this.context = await this.browser.newContext();

        // Create browser page
        this.page = await this.context.newPage();

        // Initialize all Page Objects
        this.initializePages();
    }


    initializePages(): void {

        this.loginPage = new LoginPage(this.page, this.context);

        this.homePage = new HomePage(this.page, this.context);

        this.leadsPage = new LeadsPage(this.page, this.context);

        this.createLeadPage = new CreateLeadPage(this.page, this.context);

        this.viewLeadPage = new ViewLeadPage(this.page, this.context);
    }


    async closeBrowser(): Promise<void> {

        if (this.browser) {
            await this.browser.close();
        }
    }
}


// Register CustomWorld with Cucumber
setWorldConstructor(CustomWorld);