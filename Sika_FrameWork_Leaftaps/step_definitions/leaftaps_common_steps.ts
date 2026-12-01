import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../hooks/custom-world";
import { FakerData } from "../utils/fakerUtils";
import { readJsonData } from "../utils/data-reader";
import { LONG_STEP_TIMEOUT } from "../config/config";

/**
 * Two-column table: name | value
 *   faker:<type>  -> random value, e.g. faker:firstName, faker:uniqueTitle
 *   anything else -> used as written; may use ${name} of an earlier row
 * Later steps read the values back as ${name}
 */
Given('Generate test data', function (this: CustomWorld, table: DataTable) {
    for (const [key, source] of table.raw()) {
        const value = this.resolve(source);
        this.save(key, value.startsWith('faker:') ? FakerData.generate(value.slice('faker:'.length)) : value);
    }
});

// Copies one section of a JSON file in test-data, e.g. "lead" -> ${lead.company}, ${lead.updatedTitle}
Given('Load test data {string} from {string}', function (this: CustomWorld, section: string, fileName: string) {
    const data = readJsonData(fileName)[section];
    if (!data) {
        throw new Error(`Section "${section}" not found in ${fileName}`);
    }
    for (const [key, value] of Object.entries(data)) {
        this.save(`${section}.${key}`, String(value));
    }
});

When('Click on the {string} tab', async function (this: CustomWorld, tabName: string) {
    await this.homePage.clickTab(this.resolve(tabName));
});

When('Click on the {string} shortcut', async function (this: CustomWorld, linkName: string) {
    await this.homePage.clickShortcut(this.resolve(linkName));
});

When('Click on the Edit link', async function (this: CustomWorld) {
    await this.homePage.clickEdit();
});

When('Click on the Update button', async function (this: CustomWorld) {
    await this.homePage.clickUpdate();
});

// findButton: "Find Leads", "Find Accounts" or "Find Contacts"
When('Search the record by id {string} using {string}', async function (this: CustomWorld, id: string, findButton: string) {
    await this.homePage.searchById(this.resolve(id), this.resolve(findButton));
});

When('Open the record {string} from the search results', async function (this: CustomWorld, id: string) {
    await this.homePage.openRecordFromResult(this.resolve(id));
});

When('Select the From record {string} using {string}', { timeout: LONG_STEP_TIMEOUT }, async function (this: CustomWorld, id: string, findButton: string) {
    await this.homePage.selectFromRecord(this.resolve(id), this.resolve(findButton));
});

When('Select the To record {string} using {string}', { timeout: LONG_STEP_TIMEOUT }, async function (this: CustomWorld, id: string, findButton: string) {
    await this.homePage.selectToRecord(this.resolve(id), this.resolve(findButton));
});

When('Click on the Merge button and accept the confirmation', async function (this: CustomWorld) {
    await this.homePage.clickMerge();
});

Then('Verify the page title contains {string}', async function (this: CustomWorld, title: string) {
    await this.homePage.verifyPageTitle(this.resolve(title));
});

Then('Verify the section header contains {string}', async function (this: CustomWorld, header: string) {
    await this.homePage.verifySectionHeader(this.resolve(header));
});

Then('Verify no records are displayed', async function (this: CustomWorld) {
    await this.homePage.verifyNoRecords();
});

Then('Verify the warning message contains {string}', async function (this: CustomWorld, message: string) {
    await this.homePage.verifyWarningMessage(this.resolve(message));
});
