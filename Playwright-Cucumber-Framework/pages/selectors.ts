
import { Page, Locator } from '@playwright/test';

export const selectors = {

    // Login Page
    login: {
        username: '//input[@id="username"]',
        password: '//input[@id="password"]',
        loginButton: '//input[@value="Login"]'
    },

    // Home Page
    home: {
        crmMenu: 'a>img'
    },

    // Leads Navigation
    leads: {
        leadsLink: (page: Page): Locator =>
            page.getByText('Leads', { exact: true }).first(),

        createLeadLink: (page: Page): Locator =>
            page.getByText('Create Lead', { exact: true }).first()
    },

    // Create Lead Page
    createLead: {
        companyName: '//input[@id="createLeadForm_companyName"]',
        firstName: '//input[@id="createLeadForm_firstName"]',
        lastName: '//input[@id="createLeadForm_lastName"]',
        createButton: '//input[@value="Create Lead"]'
    },

    // View Lead Page
    viewLead: {
        editLink: '//a[text()="Edit"]',
        companyName: '//span[@id="viewLead_companyName_sp"]'
    }

};
