import { Page, BrowserContext, Locator } from '@playwright/test';

export class PlaywrightWrapper {

    protected page: Page;
    protected context: BrowserContext;

    constructor(page: Page, context: BrowserContext) {
        this.page = page;
        this.context = context;
    }

    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    async fill(locator: Locator, value: string): Promise<void> {
        await locator.fill(value);
    }

    async getText(locator: Locator): Promise<string> {
        return (await locator.textContent()) ?? '';
    }

    async getInputValue(locator: Locator): Promise<string> {
        return await locator.inputValue();
    }

    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async waitForVisible(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
    }

    async takeScreenshot(path: string): Promise<void> {
        await this.page.screenshot({
            path: path,
            fullPage: true
        });
    }

    async selectByValue(locator: Locator, value: string): Promise<void> {
        await locator.selectOption({ value: value });
    }

    async selectByLabel(locator: Locator, label: string): Promise<void> {
        await locator.selectOption({ label: label });
    }

    async selectByIndex(locator: Locator, index: number): Promise<void> {
        await locator.selectOption({ index: index });
    }

    async check(locator: Locator): Promise<void> {
        await locator.check();
    }

    async uncheck(locator: Locator): Promise<void> {
        await locator.uncheck();
    }

    async isChecked(locator: Locator): Promise<boolean> {
        return await locator.isChecked();
    }

    async doubleClick(locator: Locator): Promise<void> {
        await locator.dblclick();
    }

    async mouseHover(locator: Locator): Promise<void> {
        await locator.hover();
    }

    async dragAndDrop(source: Locator, target: Locator): Promise<void> {
        await source.dragTo(target);
    }

    async acceptAlert(): Promise<void> {
        this.page.once('dialog', async (dialog) => {
            await dialog.accept();
        });
    }

    async dismissAlert(): Promise<void> {
        this.page.once('dialog', async (dialog) => {
            await dialog.dismiss();
        });
    }

    async acceptPrompt(value: string): Promise<void> {
        this.page.once('dialog', async (dialog) => {
            await dialog.accept(value);
        });
    }

    async getFrameLocator(frameSelector: string, elementSelector: string): Promise<Locator> {
        return this.page.frameLocator(frameSelector).locator(elementSelector);
    }

    async switchToNewTab(action: () => Promise<void>): Promise<Page> {
        const newPagePromise = this.context.waitForEvent('page');

        await action();

        const newPage = await newPagePromise;
        await newPage.waitForLoadState();

        return newPage;
    }

    async switchToTab(index: number): Promise<Page> {
        const pages = this.context.pages();

        if (!pages[index]) {
            throw new Error(`Tab index ${index} not found`);
        }

        this.page = pages[index];
        return this.page;
    }


    async switchToParentPage(): Promise<Page> {
        const pages = this.context.pages();

        if (!pages[0]) {
            throw new Error('Parent page not found');
        }

        this.page = pages[0];
        return this.page;
    }

    async pressKey(locator: Locator, key: string): Promise<void> {
        await locator.press(key);
    }

    async keyboardPress(key: string): Promise<void> {
        await this.page.keyboard.press(key);
    }

    async uploadFile(locator: Locator, filePath: string): Promise<void> {
        await locator.setInputFiles(filePath);
    }

    async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
        return await locator.getAttribute(attribute);
    }

    async getAllTexts(locator: Locator): Promise<string[]> {
        return await locator.allTextContents();
    }

    async waitForHidden(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'hidden' });
    }


    async refresh(): Promise<void> {
        await this.page.reload();
    }

    async goBack(): Promise<void> {
        await this.page.goBack();
    }

    async goForward(): Promise<void> {
        await this.page.goForward();
    }

    async verifyTitleContains(expectedTitle: string): Promise<boolean> {
        const actualTitle = await this.page.title();
        return actualTitle.includes(expectedTitle);
    }

    async verifyTextContains(locator: Locator, expectedText: string): Promise<boolean> {
        const actualText = await locator.textContent();
        return (actualText ?? '').includes(expectedText);
    }

    async verifyVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async executeScript<T>(script: () => T): Promise<T> {
        return await this.page.evaluate(script);
    }

    async getIdFromText(locator: Locator): Promise<string> {
        const text = await locator.textContent();
        return (text ?? '').trim();
    }

}