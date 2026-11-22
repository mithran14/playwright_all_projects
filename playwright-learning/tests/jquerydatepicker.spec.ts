import { test , expect, Locator,Page  } from "@playwright/test";

async function selectDate(targetYear:string,targetMonth:string,targetDate:string,page:Page,isFuture:boolean){

    while (true) {
        const currrentMonth =  await page.locator('.ui-datepicker-month').textContent();
        const currrentYear = await page.locator('.ui-datepicker-year').textContent();

        //console.log(currrentMonth,currrentYear );
        
        if (currrentMonth===targetMonth && currrentYear ===targetYear) {
            break;
        }

        if(isFuture===false){
            const past:Locator =  page.locator('.ui-datepicker-prev');
            await past.click();   //past
        }
        else{
            const future:Locator =  page.locator('.ui-datepicker-next');
            await future.click();   //past
        }
    }
    const allDates:Locator[] =  await page.locator('.ui-datepicker-calendar td').all()

    for(let date of allDates){
        const edate = await date.innerText()
        //console.log(edate);
        
        if(edate === targetDate){
            await date.click();
            break;
        }
    }
}

test("learn dynamic table", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForLoadState("domcontentloaded");

    const dateInput:Locator =  page.locator('#datepicker');
    await dateInput.click();
    console.log("date field clicked");
    
    const year= '2025';
    const month= 'January';
    const date= '30';

    selectDate(year,month,date,page,false);
    await page.waitForTimeout(3000);
    console.log(await dateInput.inputValue());
    
    
    expect(dateInput).toHaveValue('01/30/2025');

})