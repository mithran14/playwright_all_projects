import { test, expect } from "@playwright/test";


//fixure - global variable
test("verify the title", async({page})=>{
    await page.goto("http:/www.automationpractice.pl/index.php");
    //page.waitForTimeout(4000)
    let title:string = await page.title();
    console.log("Title:",title);
    
    await expect(page).toHaveTitle("Redirecting...");
})