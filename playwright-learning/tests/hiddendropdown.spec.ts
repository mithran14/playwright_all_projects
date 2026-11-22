import { test, expect, Locator} from "@playwright/test";
import { log } from "node:console";

test.use({

    storageState:'Data/sflogin.json'
})


test("storagestate auth file creation", async ({page}) => {
    test.setTimeout(190000);

    await page.goto("https://www.flipkart.com/");
await page.waitForLoadState("domcontentloaded");

const search: Locator = page.locator('(//input[@name="q"])[1]');

await search.pressSequentially("smar");
await page.waitForTimeout(4000)
await search.pressSequentially("t");
await page.waitForTimeout(3000)
const smartList: Locator = page.locator("ul > li");

// Wait for suggestions to appear
await smartList.first().waitFor({ state: "visible" });

const total: number = await smartList.count();
console.log("Total list items:", total);

for (let i = 0; i < total; i++) {
    const text: string = (await smartList.nth(i).innerText()).trim();

    console.log(text);

    if (text.toLowerCase() === "smartphone") {
        console.log("Selected:", text);
        await smartList.nth(i).click();
        break;
    }
}






    })