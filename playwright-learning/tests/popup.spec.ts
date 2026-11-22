import { test,expect } from "@playwright/test";

test("handle tabs",async({browser})=>{

    const context = await browser.newContext();

    const page= await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    
    await Promise.all([page.waitForEvent('popup'), await page.locator('#PopUp').click()]);
    
    const allPopupWindows = context.pages();
    allPopupWindows[2].url()
    console.log(allPopupWindows.length);
    console.log(allPopupWindows[2].url());
    for(let pw of allPopupWindows){  
        console.log(pw.url());
        const title=await pw.title();
        if(title.includes('Playwright')){
            await pw.locator('.getStarted_Sjon').click();
            await pw.close();
        }
    }

    await page.waitForTimeout(3000);

})