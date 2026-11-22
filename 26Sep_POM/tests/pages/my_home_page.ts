import {Page, Locator} from "@playwright/test"

export class MyHomePage{
page:Page;
clickLeadsLink:Locator;


constructor(page:Page){     //https://leaftaps.com/opentaps/control/main
this.page=page;
this.clickLeadsLink=this.page.getByRole("link",{name:"Leads"});
}

async clickLeads(){
await this.clickLeadsLink.click();
}
}