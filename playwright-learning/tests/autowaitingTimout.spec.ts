import { test,expect } from "@playwright/test";

test("auto wait",async({page})=>{

    test.setTimeout(40000)

    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForLoadState("domcontentloaded");

    //Assertions
    await expect(page).toHaveURL("https://www.emowebshop.tricentis.com/",{timeout:10000});
    await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout:10000});

    //Actions
    await page.locator('#small-searchterms').fill('Laptop',{force:true});
    await page.locator('.button-1 search-box-button').click({force:true});
    await page.waitForLoadState();
    await page.waitForTimeout(3000)

})