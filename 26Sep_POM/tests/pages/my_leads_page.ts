import {Page, Locator} from "@playwright/test"

export class MyLeadsPage{
page:Page;
clickCreateLeadsLink:Locator;


constructor(page:Page){     //https://leaftaps.com/opentaps/control/main
this.page=page;
this.clickCreateLeadsLink=this.page.getByRole("link",{name:"Create Lead"});
}

async clickCreateLeads(){
await this.clickCreateLeadsLink.click();
}
}