
import { test, expect, Locator } from "@playwright/test";

test("verify the title", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForLoadState("domcontentloaded");

    const allProduct:Locator = page.locator(".product-title")

    const count = await allProduct.count();

    const allTexts = await allProduct.allTextContents();

    const Texts:string[] = allTexts.map(text=>text.trim());


    for(let allText of Texts ){
        console.log(allText);
        
    }
    console.log("************************************");
    const itexts = await allProduct.allInnerTexts();

    for(let allText of itexts ){
        console.log(allText);
        
    }
    console.log("************************************");
    const allLocator:Locator[] = await allProduct.all();

    for(let locator of allLocator ){
        console.log(await locator.innerText());
        
    }




})
