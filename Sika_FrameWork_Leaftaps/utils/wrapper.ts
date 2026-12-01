import { Page, BrowserContext, expect } from '@playwright/test';
import path from 'path';
import { DEFAULT_TIMEOUT } from '../config/config';
import { createLogger } from './logger';
const logger = createLogger('wrapper');

/**
 * Wrapper class for Playwright Page interactions.
 * Page objects in /pages extend this class; every action is written to the log.
 * The optional "name" parameters are only used to make the log readable.
 */
export class PlaywrightWrapper {

  public page: Page;
  public context: BrowserContext

  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
  }

  /**
   * Navigate to a URL
   * @param url - The URL to navigate to
   */
  async navigateTo(url: string): Promise<void> {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'load', timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Get page title after the page has loaded
   * @returns The page title
   */
  async getTitle(): Promise<string> {
    await this.page.waitForLoadState('load');
    const title = await this.page.title();
    logger.info(`Page title: ${title}`);
    return title;
  }

  /**
   * Get the current URL
   * @returns The current URL
   */
  async getCurrentUrl(): Promise<string> {
    const url = this.page.url();
    logger.info(`Current URL: ${url}`);
    return url;
  }

  /**
   * Click on an element (waits for it to be visible and enabled)
   * @param selector - The element selector
   * @param name - Readable element name for the log
   */
  async click(selector: string, name: string = selector): Promise<void> {
    logger.info(`Clicking on: ${name}`);
    await this.page.locator(selector).click({ timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Click on an element without the actionability checks
   * @param selector - The element selector
   * @param name - Readable element name for the log
   */
  async forceClick(selector: string, name: string = selector): Promise<void> {
    logger.info(`Force clicking on: ${name}`);
    await this.page.locator(selector).click({ force: true, timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Click an element that opens a confirm dialog (e.g. "Are you sure?") and accept it
   * @param selector - The element selector
   * @param name - Readable element name for the log
   */
  async clickAndAcceptDialog(selector: string, name: string = selector): Promise<void> {
    logger.info(`Clicking on: ${name} and accepting the confirmation`);
    this.page.once('dialog', async (dialog) => {
      logger.info(`Dialog message: ${dialog.message()}`);
      await dialog.accept();
    });
    await this.page.locator(selector).click({ timeout: DEFAULT_TIMEOUT });
    await this.page.waitForLoadState('load');
  }

  /**
   * Double click on an element
   * @param selector - The element selector
   */
  async doubleClick(selector: string): Promise<void> {
    logger.info(`Double clicking on: ${selector}`);
    await this.page.dblclick(selector, { timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Fill an input element after clearing it
   * @param selector - The input element selector
   * @param value - The value to fill
   * @param name - Readable element name for the log
   */
  async fill(selector: string, value: string, name: string = selector): Promise<void> {
    logger.info(`Filling ${name} with value: ${value}`);
    const element = this.page.locator(selector);
    await element.clear({ timeout: DEFAULT_TIMEOUT });
    await element.fill(value, { timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Fill a password or other secret; the value is not written to the log
   * @param selector - The input element selector
   * @param value - The secret value
   * @param name - Readable element name for the log
   */
  async fillSecret(selector: string, value: string, name: string = selector): Promise<void> {
    logger.info(`Filling ${name} with value: ********`);
    const element = this.page.locator(selector);
    await element.clear({ timeout: DEFAULT_TIMEOUT });
    await element.fill(value, { timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Fill an input element and press Enter
   * @param selector - The input element selector
   * @param value - The value to fill
   */
  async fillAndEnter(selector: string, value: string): Promise<void> {
    await this.fill(selector, value);
    await this.page.locator(selector).press('Enter');
  }

  /**
   * Check if an element is visible right now (does not wait)
   * @param selector - The element selector
   * @returns True if the element is visible, false otherwise
   */
  async isVisible(selector: string): Promise<boolean> {
    logger.info(`Checking if ${selector} is visible`);
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Wait for an element to be visible
   * @param selector - The element selector
   * @param timeout - The timeout in milliseconds (optional)
   */
  async waitForVisible(selector: string, timeout = DEFAULT_TIMEOUT): Promise<void> {
    logger.info(`Waiting for ${selector} to be visible`);
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Wait for an element to be hidden
   * @param selector - The element selector
   * @param timeout - The timeout in milliseconds (optional)
   */
  async waitForHidden(selector: string, timeout = DEFAULT_TIMEOUT): Promise<void> {
    logger.info(`Waiting for ${selector} to be hidden`);
    await this.page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  /**
   * Get text from an element
   * @param selector - The element selector
   * @returns The element text
   */
  async getText(selector: string): Promise<string> {
    logger.info(`Getting text from: ${selector}`);
    const text = await this.page.locator(selector).innerText({ timeout: DEFAULT_TIMEOUT });
    logger.info(`Text content: ${text}`);
    return text;
  }

  /**
   * Get the current value of an input element
   * @param selector - The input element selector
   * @returns The input value
   */
  async getInputValue(selector: string): Promise<string> {
    const value = await this.page.locator(selector).inputValue({ timeout: DEFAULT_TIMEOUT });
    logger.info(`Input value of ${selector}: ${value}`);
    return value;
  }

  /**
   * Get an attribute value of an element
   * @param selector - The element selector
   * @param attribute - The attribute name
   */
  async getAttribute(selector: string, attribute: string): Promise<string | null> {
    return await this.page.locator(selector).getAttribute(attribute, { timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Get all text values from elements matching a selector
   * @param selector - The element selector
   * @returns Array of text values
   */
  async getAllTexts(selector: string): Promise<string[]> {
    logger.info(`Getting all texts from: ${selector}`);
    const elements = this.page.locator(selector);
    const count = await elements.count();
    const texts: string[] = [];

    for (let i = 0; i < count; i++) {
      const text = await elements.nth(i).innerText();
      texts.push(text);
    }

    logger.info(`Found ${texts.length} texts`);
    return texts;
  }

  /**
   * Leaftaps view pages show records as "Name (12345)"; returns the number in brackets
   * @param selector - The element holding the name and id
   */
  async getIdFromText(selector: string): Promise<string> {
    const text = await this.getText(selector);
    const match = text.match(/\((\d+)\)/);
    if (!match) {
      throw new Error(`No id in brackets found in text "${text}" of ${selector}`);
    }
    return match[1];
  }

  /**
   * Select an option from a dropdown by value
   * @param selector - The dropdown selector
   * @param value - The value to select
   */
  async selectByValue(selector: string, value: string): Promise<void> {
    logger.info(`Selecting value ${value} from dropdown ${selector}`);
    await this.page.selectOption(selector, { value });
  }

  /**
   * Select an option from a dropdown by label
   * @param selector - The dropdown selector
   * @param label - The label to select
   */
  async selectByLabel(selector: string, label: string): Promise<void> {
    logger.info(`Selecting label ${label} from dropdown ${selector}`);
    await this.page.selectOption(selector, { label });
  }

  /**
   * Select an option from a dropdown by index
   * @param selector - The dropdown selector
   * @param index - The option index
   */
  async selectByIndex(selector: string, index: number): Promise<void> {
    logger.info(`Selecting index ${index} from dropdown ${selector}`);
    await this.page.selectOption(selector, { index });
  }

  /**
   * Check a checkbox or radio button if it is not checked yet
   * @param selector - The checkbox selector
   */
  async check(selector: string): Promise<void> {
    logger.info(`Checking: ${selector}`);
    await this.page.locator(selector).check({ timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Hover over an element
   * @param selector - The element selector
   */
  async mouseHover(selector: string): Promise<void> {
    logger.info(`Hovering over: ${selector}`);
    await this.page.locator(selector).hover({ timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Hover over a menu and click an item that appears
   * @param hoverSelector - The menu selector
   * @param clickSelector - The menu item selector
   */
  async mouseHoverAndClick(hoverSelector: string, clickSelector: string): Promise<void> {
    await this.mouseHover(hoverSelector);
    await this.click(clickSelector);
  }

  /**
   * Drag an element onto another element
   * @param sourceSelector - The element to drag
   * @param targetSelector - The drop target
   */
  async dragAndDrop(sourceSelector: string, targetSelector: string): Promise<void> {
    logger.info(`Dragging ${sourceSelector} to ${targetSelector}`);
    await this.page.locator(sourceSelector).dragTo(this.page.locator(targetSelector));
  }

  /**
   * Upload a file through an input[type=file]
   * @param selector - The file input selector
   * @param filePath - Path of the file, relative to the project root
   */
  async uploadFile(selector: string, filePath: string): Promise<void> {
    logger.info(`Uploading file: ${filePath}`);
    await this.page.locator(selector).setInputFiles(path.resolve(filePath));
  }

  /**
   * Click an element that opens a new tab or popup and make it the active page
   * @param selector - The element that opens the new tab
   */
  async childTab(selector: string): Promise<void> {
    logger.info(`Opening new tab from: ${selector}`);
    const [newPage] = await Promise.all([
      this.context.waitForEvent('page'),
      this.page.locator(selector).click({ timeout: DEFAULT_TIMEOUT })
    ]);
    await newPage.waitForLoadState('load');
    this.page = newPage;
  }

  /**
   * Make the first tab of the browser context the active page again
   */
  async switchToParentPage(): Promise<void> {
    logger.info('Switching to parent tab');
    const pages = this.context.pages();
    if (pages.length === 0) {
      throw new Error('Parent page is not available');
    }
    this.page = pages[0];
    await this.page.bringToFront();
  }

  /**
   * Switch to a tab by index
   * @param index - The tab index
   */
  async switchToTab(index: number): Promise<void> {
    logger.info(`Switching to tab index: ${index}`);
    const pages = this.context.pages();

    if (index >= pages.length) {
      throw new Error(`Tab index out of bounds: ${index}, total tabs: ${pages.length}`);
    }

    this.page = pages[index];
    await this.page.bringToFront();
  }

  /**
   * Assert the page title contains the expected text (retries until timeout)
   * @param expectedTitle - Text the title should contain
   */
  async verifyTitleContains(expectedTitle: string): Promise<void> {
    logger.info(`Verifying page title contains: ${expectedTitle}`);
    await expect(this.page).toHaveTitle(new RegExp(escapeRegExp(expectedTitle)), { timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Assert an element's text contains the expected text, ignoring case (retries until timeout)
   * @param selector - The element selector
   * @param expectedText - Text the element should contain
   */
  async verifyTextContains(selector: string, expectedText: string): Promise<void> {
    logger.info(`Verifying ${selector} contains: ${expectedText}`);
    await expect(this.page.locator(selector).first())
      .toContainText(expectedText, { ignoreCase: true, timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Assert an element is visible (retries until timeout)
   * @param selector - The element selector
   * @param name - Readable element name for the log
   */
  async verifyVisible(selector: string, name: string = selector): Promise<void> {
    logger.info(`Verifying ${name} is visible`);
    await expect(this.page.locator(selector).first()).toBeVisible({ timeout: DEFAULT_TIMEOUT });
  }

  /**
   * Take a screenshot
   * @param path - The file path to save the screenshot
   */
  async takeScreenshot(path: string): Promise<void> {
    logger.info(`Taking screenshot: ${path}`);
    await this.page.screenshot({ path, fullPage: true });
  }

  /**
   * Execute JavaScript in the page context
   * @param script - The JavaScript code to execute
   * @param args - Arguments to pass to the script
   * @returns The result of script execution
   */
  async executeScript<T>(script: string, ...args: any[]): Promise<T> {
    logger.info('Executing JavaScript');
    return await this.page.evaluate(script, ...args);
  }

  /**
   * Refresh the current page
   */
  async refresh(): Promise<void> {
    logger.info('Refreshing page');
    await this.page.reload({ waitUntil: 'networkidle' });
  }

  /**
   * Go back in browser history
   */
  async goBack(): Promise<void> {
    logger.info('Going back in browser history');
    await this.page.goBack({ waitUntil: 'networkidle' });
  }

  /**
   * Go forward in browser history
   */
  async goForward(): Promise<void> {
    logger.info('Going forward in browser history');
    await this.page.goForward({ waitUntil: 'networkidle' });
  }

  async keyBoardpress(selector: string, key: string): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible' });
    await this.page.locator(selector).focus()
    await this.page.keyboard.press(key);
  }
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
