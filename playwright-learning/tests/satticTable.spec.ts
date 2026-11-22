
import { test, expect, Locator } from "@playwright/test";

test("verify the title", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table: Locator = page.locator("table[name='BookTable'] tbody");
    const row: Locator = table.locator("tr");
    const header: Locator = row.locator("th");
    const col: Locator = row.locator("td");

    console.log("Table count:", await table.count());
    console.log("Row count:", await row.count());
    console.log("Header count:", await header.count());
    console.log("Column count:", await col.count());

    // const allData:Locator[]= await row.all();

    // for (let data of allData.slice(1)) {
    //    const col = await data.allInnerTexts();
    //    console.log(col.join('\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t'));
    // }
    const allData1:Locator[]= await row.all();
    console.log(allData1);
    
    let books:string[] = []
    for (let data of allData1.slice(1)) {
        const cells= await data.locator("td").allInnerTexts();
        const author =cells[1]
        const book =cells[0]

        if (author==='Mukesh'){
            books.push(book)  
        }
    }
    console.log(books);
});
