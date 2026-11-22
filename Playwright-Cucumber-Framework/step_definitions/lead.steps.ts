import {
    Given,
    When,
    Then
} from '@cucumber/cucumber';

import { strict as assert } from 'node:assert';

import { CustomWorld } from '../hooks/custom-world';
import { config } from '../config/config';
import { credentials } from '../config/credentials';


// Step 1: Launch Application
Given(
    'I launch the LeafTaps application',
    async function (this: CustomWorld) {

        await this.loginPage.navigateTo(config.baseUrl);

        console.log('LeafTaps application launched');
    }
);


// Step 2: Login
When(
    'I login with valid credentials',
    async function (this: CustomWorld) {

        await this.loginPage.login(
            credentials.username,
            credentials.password
        );

        console.log('Login completed successfully');
    }
);


// Step 3: Navigate to Create Lead page
When(
    'I navigate to the Create Lead page',
    async function (this: CustomWorld) {

        await this.homePage.clickCrmMenu();

        await this.leadsPage.navigateToCreateLead();

        console.log('Navigated to Create Lead page');
    }
);


// Step 4: Enter Lead details and create
When(
    'I create a lead with company {string}, first name {string} and last name {string}',
    async function (this: CustomWorld,companyName: string,firstName: string,lastName: string) {

        await this.createLeadPage.createLead(companyName,firstName,lastName);

        console.log('Lead creation submitted');
    }
);


// Step 5: Verify created Lead
Then(
    'the created lead should display company name {string}',
    async function (this: CustomWorld,expectedCompanyName: string) {

        const editButtonVisible = await this.viewLeadPage.isEditButtonVisible();

        assert.equal(editButtonVisible,true,'Edit button is not visible after lead creation');

        const actualCompanyName = await this.viewLeadPage.getCompanyName();

        assert.ok(
            actualCompanyName.includes(expectedCompanyName),
            `Expected company name: ${expectedCompanyName}, but found: ${actualCompanyName}`
        );

        console.log('Lead creation verified successfully');
    }
);