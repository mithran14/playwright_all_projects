import { test, expect, Locator} from "@playwright/test";

test("To launch a browser", async ({page}) => {
    test.setTimeout(80000);

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForLoadState("domcontentloaded");
    await expect(page).toHaveTitle(/Automation Testing/);    
    const EnterName: Locator= page.getByRole('textbox',{name:"Enter Name"});
    await expect(EnterName).toBeVisible();
    const maxLength = await EnterName.getAttribute('maxlength');
    console.log(`Maximum length: ${maxLength}`);
    await EnterName.fill("John Doe");
    const enteredValue = await EnterName.inputValue();
    console.log(`Entered value: ${enteredValue}`);
    await expect(EnterName).toHaveValue("John Doe");

})


test.only("checkbox", async({page})=>{
    test.setTimeout(80000);

await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForLoadState("domcontentloaded");

    // const maleLocator:Locator= page.locator("#male");
    // await expect(maleLocator).toBeVisible();
    // expect(await maleLocator.isVisible()).toBe(true)
    // expect(await maleLocator.isChecked()).toBe(false)
    // await maleLocator.check();
    // expect(await maleLocator.isChecked()).toBe(true)

    const days:string[] = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
    const checkboxes:Locator[] = days.map(index=>page.getByLabel(index));
    const length:number = checkboxes.length;
    // const checkday:Locator = page.getByLabel("Sunday");
    // await expect(checkday).toBeVisible();
    // await checkday.check();
    // expect(await checkday.isChecked()).toBe(true)

     

    for(const checkbox of checkboxes){

        await checkbox.check()
        await expect(checkbox).toBeChecked()

    }

    for(const checkbox of checkboxes.slice(-2)){

        await checkbox.uncheck()
        await expect(checkbox).not.toBeChecked()

    }

    await page.waitForTimeout(2000)


    for(const checkbox of checkboxes){

        if(await checkbox.isChecked()){
            await checkbox.uncheck()
            await expect(checkbox).not.toBeChecked()
        }
        else{
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }
    }

    await page.waitForTimeout(2000)

    let indexes:number[] = [0,2];

    for(const i of indexes ){

        await checkboxes[i].check()
        await expect(checkboxes[i]).toBeChecked()

    }
   

    const weekday:string = "Thursday";


    for(const label of days ){

        if (label.toLowerCase() === weekday.toLowerCase() ) {
            expect(await page.getByLabel(label).check());
        }
    }
})

