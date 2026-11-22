import { test, expect, Locator} from "@playwright/test";


test("To launch a browser", async ({page}) => {
    test.setTimeout(80000);

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForLoadState("domcontentloaded");
    await expect(page).toHaveTitle(/Automation Testing/);  
    
    // const country:Locator= page.locator('#country');
    
    // await country.selectOption('India')
    // await page.waitForTimeout(2000)
    // await country.selectOption({value:'canada'})
    // await page.waitForTimeout(2000)
    // await country.selectOption({label:'Australia'})
    // await page.waitForTimeout(2000)
    // await country.selectOption({index:3})

    // await page.waitForTimeout(4000)


    // const dropdowns:Locator= page.locator('#country>option');
    // const count:number=await dropdowns.count()
    // console.log(await dropdowns.allTextContents());
    // const cropdownvalues:string[]=(await dropdowns.allTextContents()).map(text=>text.trim())
    // console.log(cropdownvalues);

    // expect(cropdownvalues).toContain('Japan')


    // const colors:Locator= page.locator('#colors');
    // await colors.selectOption(['Red','Blue','Green'])
    // await page.waitForTimeout(2000)
    // await colors.selectOption(['yellow','white'])
    // await page.waitForTimeout(2000)
    // await colors.selectOption([{label:'Red'},{label:'Blue'},{label:'Green'}])
    // await page.waitForTimeout(2000)

    const dropdowns:Locator= page.locator('#colors>option');
    const colr:string[]=(await dropdowns.allTextContents()).map(text=>text.trim())
    console.log(colr);

    const original:string[] = [...colr]
    const sorted:string[] = [...colr].sort()

    console.log(original);
    console.log(sorted);

    //expect(original).toEqual(sorted)

    const myset=new Set<string>()
    const arry:string[] = []

    for(const co of colr){
        if (myset.has(co)) {
            arry.push(co)
        }
        else{
            myset.add(co)
        }
    }

    //expect(arry).toBe(0)

    console.log(arry);
    



    
    

})