import {Page, Locator} from "@playwright/test"

export class WelcomePage{
page:Page;
crmsfalink:Locator;

constructor(page:Page){     //https://leaftaps.com/opentaps/control/main
this.page=page;
this.crmsfalink=this.page.getByRole("link",{name:"CRM/SFA"});
}

async clickCrmsfa(){
await this.crmsfalink.click();
}
}