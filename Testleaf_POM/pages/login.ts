import { Browser, chromium,Page } from "@playwright/test";   

    
 export class login{

     page:Page 
    // browser:Browser 
    constructor(tpage : Page){
        this.page = tpage
        // this.browser = browser
    }

    async enterUrl(url:string):  Promise<void> {
        await this.page.goto(url);
    }

    async enterUserName(useranme:string): Promise<void>{
        await this.page.locator('//input[@id="username"]').fill(useranme);
    }
    
    async enterPassword(password:string):   Promise<void>{
        await this.page.locator('//input[@id="password"]').fill(password);
    }

    async clickLogin():  Promise<void>{
        await this.page.locator('//input[@value="Login"]').click();
    }

    // async closeBrowser() {
    //     await this.browser.close()
    // }

}




// async function doLogin(){
//     let browser = await chromium.launch({headless:false})
//     let context = await browser.newContext()
//     let page = await context.newPage()

//     let lp = new login(page, browser)
//     lp.enterUrl("https://leaftaps.com/opentaps/control/login")
//     lp.enterUserName("democsr2")
//     lp.enterPassword("crmsfa")
//     lp.clickLogin()
// }