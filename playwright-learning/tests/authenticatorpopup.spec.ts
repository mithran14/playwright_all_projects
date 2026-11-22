import { test,expect } from "@playwright/test";

test("handle tabs",async({browser})=>{

    const context = await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});

    const page= await context.newPage();

    //https://username:password@the-internet.herokuapp.com/basic_auth

     await page.goto("https://the-internet.herokuapp.com/basic_auth");
    await page.waitForLoadState();
    await page.waitForTimeout(3000)

})