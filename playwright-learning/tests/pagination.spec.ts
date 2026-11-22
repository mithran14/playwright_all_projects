import { test , expect, Locator  } from "@playwright/test";


test("pagination table", async ({page}) => {


    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    //page.waitForTimeout(4000)
    

    let hasmorepages = true
    while (hasmorepages) {

        const table: Locator = page.locator("#example tbody");
        const rows: Locator[] = await table.locator("tr").all();
        //const header: Locator = row.locator("th");
        //const col: Locator = row.locator("td");

        for(let row of rows){
            console.log(await row.innerText());
        }
        //

        await page.waitForTimeout(2000)
        const pageNext: Locator = page.locator("button[aria-label='Next']:has-text('›')");

        const isDisabled = await pageNext.getAttribute('class');

        if (isDisabled?.includes('disabled')) {
            console.log("This is the last page");
            hasmorepages = false
        }
        else{
            console.log("********************************************************");
            await pageNext.click()
        }
    }
})


test("filter table", async ({page}) => {


    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    
    

        const filter: Locator = page.locator("#dt-length-0");
        await filter.selectOption({label:'25'});

        const table: Locator = page.locator("#example tbody");
        const rows: Locator[] = await table.locator("tr").all();
        const rowCount:number = rows.length;

        if(rowCount.toFixed(25)){
            console.log("Filter verified");  
        }

        expect(rowCount).toBe(25);
        await page.waitForTimeout(4000)
})


test.only("search table", async ({page}) => {


    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    
    

        const search: Locator = page.locator("#dt-search-0");
        await search.fill('Gavin Cortez');

        const table: Locator = page.locator("#example tbody");
        const rows: Locator[] = await table.locator("tr").all();
        const rowCount:number = rows.length;

        let matchFound=false
        if(rowCount>=1){
            console.log("table has some records");  
            
            for(let row of rows){
                let text = await row.innerText();

                if(text.includes('Gavin Cortez')){
                    console.log("Record Exist");  
                    matchFound=true
                    break;   
                }
            }
        }
        expect(matchFound).toBe(true);
        await page.waitForTimeout(4000)
})