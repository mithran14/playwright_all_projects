import {test as base} from "@playwright/test";


import {LoginPage} from "./pages/login_page";
import { WelcomePage } from "./pages/welcome_page";
import { MyHomePage } from "./pages/my_home_page";

type MyFixtures={
 myHomePage:MyHomePage;   
}


export const test =base.extend<MyFixtures>({myHomePage:async({page},use)=>{
await page.goto("https://leaftaps.com/opentaps/control/main");

let loginPageObj=new LoginPage(page);   //https://leaftaps.com/opentaps/control/main
await loginPageObj.login();

let welcomPageObj=new WelcomePage(page);
await welcomPageObj.clickCrmsfa();

let myHomePageObj=new MyHomePage(page);

await use(myHomePageObj);

}
}
)