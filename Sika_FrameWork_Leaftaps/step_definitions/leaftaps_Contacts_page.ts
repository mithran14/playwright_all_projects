import { Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../hooks/custom-world";

When('Enter contact first name as {string}', async function (this: CustomWorld, firstName: string) {
    await this.contactPage.firstName(this.resolve(firstName));
});

When('Enter contact last name as {string}', async function (this: CustomWorld, lastName: string) {
    await this.contactPage.lastName(this.resolve(lastName));
});

When('Enter contact title as {string}', async function (this: CustomWorld, title: string) {
    await this.contactPage.title(this.resolve(title));
});

When('Enter contact department as {string}', async function (this: CustomWorld, department: string) {
    await this.contactPage.department(this.resolve(department));
});

When('Enter contact email as {string}', async function (this: CustomWorld, email: string) {
    await this.contactPage.email(this.resolve(email));
});

When('Enter contact account id as {string}', async function (this: CustomWorld, accountId: string) {
    await this.contactPage.accountId(this.resolve(accountId));
});

When('Click on the Create Contact button', async function (this: CustomWorld) {
    await this.contactPage.clickCreateContact();
});

When('Save the contact id as {string}', async function (this: CustomWorld, key: string) {
    this.save(key, await this.contactPage.getContactId());
});

// Precondition: creates a contact with the mandatory fields
When('Create a contact with first name {string} last name {string} and save the id as {string}',
    async function (this: CustomWorld, firstName: string, lastName: string, key: string) {
        this.save(key, await this.contactPage.createContact(this.resolve(firstName), this.resolve(lastName)));
    });

When('Update contact first name as {string}', async function (this: CustomWorld, firstName: string) {
    await this.contactPage.updateFirstName(this.resolve(firstName));
});

When('Update contact last name as {string}', async function (this: CustomWorld, lastName: string) {
    await this.contactPage.updateLastName(this.resolve(lastName));
});

When('Update contact title as {string}', async function (this: CustomWorld, title: string) {
    await this.contactPage.updateTitle(this.resolve(title));
});

When('Update contact department as {string}', async function (this: CustomWorld, department: string) {
    await this.contactPage.updateDepartment(this.resolve(department));
});

When('Click on the Deactivate Contact link', async function (this: CustomWorld) {
    await this.contactPage.clickDeactivate();
});

Then('Verify the contact name contains {string}', async function (this: CustomWorld, name: string) {
    await this.contactPage.verifyContactName(this.resolve(name));
});

Then('Verify the contact title contains {string}', async function (this: CustomWorld, title: string) {
    await this.contactPage.verifyTitle(this.resolve(title));
});

Then('Verify the contact department contains {string}', async function (this: CustomWorld, department: string) {
    await this.contactPage.verifyDepartment(this.resolve(department));
});
