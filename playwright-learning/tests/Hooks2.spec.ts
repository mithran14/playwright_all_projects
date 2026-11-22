import {test, expect, Page} from "@playwright/test"

let page: Page;
test.beforeAll('Open app', async({browser})=>{
    page = await browser.newPage()
    await page.goto('https://www.demoblaze.com/')
    console.log("Application launched");
})

test.afterAll('Closing app', async()=>{
    await page.close();
})


test.beforeEach('login', async()=>{
   await page.locator('#login2').click();
    await page.locator('#loginusername').click();
    await page.locator('#loginpassword').click();
    await page.locator("button[onclick='logIn()']").click();
    await page.waitForTimeout(2000);
})

test.afterEach('logOut', async()=>{
    await page.locator('#logout2').click();
})


test.describe('Group1',async () => {

    test('Test1', async () => {
        console.log("Test1");
    })

    test('Test2', async () => {
        console.log("Test2");
    })
})




test.describe('Group2',async () => {

    test('Test3', async () => {
        console.log("Test4");
    })

    test('Test4', async () => {
        console.log("Tset3");
    })
    
})

