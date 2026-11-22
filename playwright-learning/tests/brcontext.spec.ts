import {test,chromium,expect} from "@playwright/test"

test('Browser context demo',async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1= await context.newPage();
    const page2= await context.newPage();

    //await page1.goto("https://testautomationpractice.blogspot.com/");


    await page1.goto("https://www.playwright.dev/");
    await page1.waitForTimeout(2000)
    await expect(page1).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
    await page2.goto("https://www.selenium.dev/");
    await expect(page2).toHaveTitle('Selenium');
    await page2.waitForTimeout(2000)
})