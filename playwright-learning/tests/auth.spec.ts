import { test, expect, Locator} from "@playwright/test";


test("storagestate auth file creation", async ({page}) => {
    test.setTimeout(120000);

    await page.goto("https://www.flipkart.com/login?ret=/");

    await page.waitForLoadState("domcontentloaded");
    
    await page.getByRole('spinbutton', { name: 'Phone Number' }).fill('9500702882');

    await page.getByRole('button', { name: 'Continue' }).click();

    await page.waitForTimeout(30000)

    await page.context().storageState({path:'Data/sflogin.json'})


})