import { test,expect,chromium } from "@playwright/test";

test("handle tabs",async()=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();

    const parentpage= await context.newPage();

    await parentpage.goto("https://testautomationpractice.blogspot.com/");
    
    const [childPage] = await Promise.all([context.waitForEvent('page'),parentpage.getByRole('button', { name: 'New Tab' }).click()]);

    const pages = context.pages();
    console.log(pages.length);
    for(let page of pages){
        
        console.log(await page.title());
    }



})