import { BrowserContext, Page } from "@playwright/test";
import { PlaywrightWrapper } from "../utils/wrapper";
import { selectors } from "./selectors";

export class HomePage extends PlaywrightWrapper {
    constructor(page: Page, context: BrowserContext) {
        super(page, context);
    }

    // Top tabs: Leads, Contacts, Accounts, Opportunities...
    public async clickTab(tabName: string) {
        await this.click(selectors.menuLink(tabName), `${tabName} tab`);
    }

    // Left shortcuts: Create Lead, Find Leads, Merge Leads, Create Account...
    public async clickShortcut(linkName: string) {
        await this.click(selectors.menuLink(linkName), `${linkName} link`);
    }

    public async verifyPageTitle(expectedTitle: string) {
        await this.verifyTitleContains(expectedTitle);
    }

    public async verifySectionHeader(expectedText: string) {
        await this.verifyTextContains(selectors.sectionHeader, expectedText);
    }

    // Common record actions shared by Lead, Account, Contact and Opportunity

    public async clickEdit() {
        await this.click(selectors.editLink, "Edit link");
    }

    public async clickUpdate() {
        await this.click(selectors.updateBtn, "Update button");
    }

    // findButton is the grid's button text: "Find Leads", "Find Accounts" or "Find Contacts"
    public async searchById(id: string, findButton: string) {
        await this.fill(selectors.record.findById, id, "ID");
        await this.click(selectors.record.findBtn(findButton), `${findButton} button`);
    }

    public async openRecordFromResult(id: string) {
        await this.click(selectors.record.resultId(id), `Record ${id}`);
    }

    public async verifyNoRecords() {
        await this.verifyTextContains(selectors.record.noRecords, "No records to display");
    }

    public async verifyWarningMessage(expectedText: string) {
        await this.verifyTextContains(selectors.record.warningMessage, expectedText);
    }

    // Lookup icon opens a Find window; picking a record fills the field and closes it
    private async selectFromLookup(lookupLocator: string, id: string, findButton: string) {
        await this.childTab(lookupLocator);
        await this.searchById(id, findButton);
        await this.openRecordFromResult(id);
        await this.switchToParentPage();
    }

    public async selectFromRecord(id: string, findButton: string) {
        await this.selectFromLookup(selectors.record.fromLookup, id, findButton);
    }

    public async selectToRecord(id: string, findButton: string) {
        await this.selectFromLookup(selectors.record.toLookup, id, findButton);
    }

    // Merge asks "Are you sure?" in a confirm dialog
    public async clickMerge() {
        await this.clickAndAcceptDialog(selectors.record.mergeBtn, "Merge button");
    }
}
