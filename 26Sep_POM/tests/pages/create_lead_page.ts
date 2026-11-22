
import {Page, Locator} from "@playwright/test"

export class CreateLeadPage{
page:Page;
cNameField:Locator;
fNameField:Locator;
lNameField:Locator;
createLeadButton:Locator;

constructor(page:Page){     //https://leaftaps.com/opentaps/control/main
this.page=page;
this.cNameField=this.page.locator("//input[@id='createLeadForm_companyName']");
this.fNameField=this.page.locator("//input[@id='createLeadForm_firstName']");
this.lNameField=this.page.locator("//input[@id='createLeadForm_lastName']");
this.createLeadButton=this.page.locator("//input[@name='submitButton']");
}

async createLead(){
await this.cNameField.fill("Testleaf");
await this.fNameField.fill("Vineeth");
await this.lNameField.fill("Rajendran");
await this.createLeadButton.click();

}
}