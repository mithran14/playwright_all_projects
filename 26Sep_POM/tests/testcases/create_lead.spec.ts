//import test from "@playwright/test";
import {MyLeadsPage} from "../pages/my_leads_page";
import {CreateLeadPage} from "../pages/create_lead_page";

import {test} from "../fixtures";


test("Test to verify create lead", async({page,myHomePage})=>{

let myLeadsPageObj=new MyLeadsPage(page);

let createLeadPageObj=new CreateLeadPage(page);

await myHomePage.clickLeads();

await myLeadsPageObj.clickCreateLeads();

await createLeadPageObj.createLead();
})