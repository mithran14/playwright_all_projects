import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../utils/wrapper";
import { createLogger } from "../utils/logger";
import { selectors } from "./selectors";

const logger = createLogger('contactPage');

export class ContactPage extends PlaywrightWrapper {
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    public async firstName(value: string) {
        await this.fill(selectors.contacts.firstName, value, "First Name")
    }

    public async lastName(value: string) {
        await this.fill(selectors.contacts.lastName, value, "Last Name")
    }

    public async title(value: string) {
        await this.fill(selectors.contacts.title, value, "Title")
    }

    public async department(value: string) {
        await this.fill(selectors.contacts.department, value, "Department")
    }

    public async email(value: string) {
        await this.fill(selectors.contacts.email, value, "Email")
    }

    public async accountId(value: string) {
        await this.fill(selectors.contacts.accountId, value, "Account")
    }

    public async clickCreateContact() {
        await this.click(selectors.contacts.createContactBtn, "Create Contact button")
    }

    // Precondition helper: Contacts tab -> Create Contact with mandatory fields; returns the new Contact ID
    public async createContact(firstName: string, lastName: string): Promise<string> {
        await this.click(selectors.menuLink("Contacts"), "Contacts tab")
        await this.click(selectors.menuLink("Create Contact"), "Create Contact link")
        await this.firstName(firstName)
        await this.lastName(lastName)
        await this.clickCreateContact()
        return await this.getContactId()
    }

    // View Contact shows the name as "First Last (12178)"
    public async getContactId(): Promise<string> {
        const contactId = await this.getIdFromText(selectors.contacts.viewFullName)
        logger.info(`Contact ID: ${contactId}`);
        return contactId
    }

    public async verifyContactName(expectedValue: string) {
        await this.verifyTextContains(selectors.contacts.viewFullName, expectedValue)
    }

    public async verifyTitle(expectedValue: string) {
        await this.verifyTextContains(selectors.contacts.viewTitle, expectedValue)
    }

    public async verifyDepartment(expectedValue: string) {
        await this.verifyTextContains(selectors.contacts.viewDepartment, expectedValue)
    }

    public async updateFirstName(value: string) {
        await this.fill(selectors.contacts.updateFirstName, value, "First Name")
    }

    public async updateLastName(value: string) {
        await this.fill(selectors.contacts.updateLastName, value, "Last Name")
    }

    public async updateTitle(value: string) {
        await this.fill(selectors.contacts.updateTitle, value, "Title")
    }

    public async updateDepartment(value: string) {
        await this.fill(selectors.contacts.updateDepartment, value, "Department")
    }

    public async clickDeactivate() {
        await this.clickAndAcceptDialog(selectors.contacts.deactivateLink, "Deactivate Contact link")
    }
}
