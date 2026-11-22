import { test , expect, Locator  } from "@playwright/test";


test("learn dynamic table", async ({page}) => {


    await page.goto("https://practice.expandtesting.com/dynamic-table");
    //page.waitForTimeout(4000)

    const table:Locator =  page.locator('.table tbody');
    const rows:Locator[] =  await table.locator('tr').all();

    let cpuLoad =''

    for(let row of rows){
        let processName:string = await row.locator('td').nth(0).innerText();
        if(processName.toLowerCase() ==='chrome'){
            cpuLoad = await row.locator('td:has-text("%")').innerText()
            console.log('Cpu Load of chrome : ',cpuLoad);
            break;
       }
    }
    const yellowText = await page.locator('#chrome-cpu').innerText();
    console.log('tota Load of chrome : ',yellowText);

    if(yellowText.includes(cpuLoad)){
        console.log('Cpu Load of chrome is eqaul');
    }

    expect(yellowText).toContain(cpuLoad);

    await page.waitForTimeout(4000)
    
    
})