@lead @regression
Feature: Leads in Leaftaps CRM

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"

  @TC001 @dataDriven
  Scenario: TC001 Create leads using CSV data
    When Create leads from CSV file "leads.csv"

  @TC002 @smoke
  Scenario: TC002 Create lead with mandatory and contact fields
    Given Generate test data
      | company   | faker:company   |
      | firstName | faker:firstName |
      | lastName  | faker:lastName  |
      | title     | faker:jobRole   |
      | phone     | faker:mobile    |
      | email     | faker:email     |
    When Click on the "Leads" tab
    And Click on the "Create Lead" shortcut
    And Enter lead company name as "${company}"
    And Enter lead first name as "${firstName}"
    And Enter lead last name as "${lastName}"
    And Enter lead title as "${title}"
    And Enter lead phone number as "${phone}"
    And Enter lead email as "${email}"
    And Click on the Create Lead button
    Then Verify the page title contains "View Lead"
    And Verify the lead first name contains "${firstName}"

  @TC003 @crud
  Scenario: TC003 Edit company name and title of a lead
    Given Load test data "lead" from "leaftapsCrudData.json"
    And Generate test data
      | firstName | faker:firstName |
      | lastName  | faker:lastName  |
    And Create a lead with company "${lead.company}" first name "${firstName}" last name "${lastName}" and save the id as "leadId"
    When Click on the "Leads" tab
    And Click on the "Find Leads" shortcut
    And Search the record by id "${leadId}" using "Find Leads"
    And Open the record "${leadId}" from the search results
    And Click on the Edit link
    And Update lead company name as "${lead.updatedCompany}"
    And Update lead title as "${lead.updatedTitle}"
    And Click on the Update button
    Then Verify the lead company name contains "${lead.updatedCompany}"
    And Verify the lead title contains "${lead.updatedTitle}"

  @TC004 @crud
  Scenario: TC004 Delete a lead and verify it is no longer found
    Given Load test data "lead" from "leaftapsCrudData.json"
    And Generate test data
      | firstName | faker:firstName |
      | lastName  | faker:lastName  |
    And Create a lead with company "${lead.company}" first name "${firstName}" last name "${lastName}" and save the id as "leadId"
    When Click on the "Leads" tab
    And Click on the "Find Leads" shortcut
    And Search the record by id "${leadId}" using "Find Leads"
    And Open the record "${leadId}" from the search results
    And Click on the Delete link
    Then Verify the page title contains "My Leads"
    When Click on the "Find Leads" shortcut
    And Search the record by id "${leadId}" using "Find Leads"
    Then Verify no records are displayed

  @TC005 @crud
  Scenario: TC005 Duplicate a lead
    Given Load test data "lead" from "leaftapsCrudData.json"
    And Generate test data
      | firstName | faker:firstName |
      | lastName  | faker:lastName  |
    And Create a lead with company "${lead.company}" first name "${firstName}" last name "${lastName}" and save the id as "leadId"
    When Click on the Duplicate Lead link
    Then Verify the page title contains "Duplicate Lead"
    When Click on the Create Lead button
    Then Verify the page title contains "View Lead"
    And Verify the lead first name contains "${firstName}"
    When Save the lead id as "duplicateLeadId"
    Then Verify the lead id "${duplicateLeadId}" is different from "${leadId}"

  @TC006 @crud
  Scenario: TC006 Merge two leads and verify the From lead is removed
    Given Load test data "lead" from "leaftapsCrudData.json"
    And Generate test data
      | fromFirstName | faker:firstName |
      | fromLastName  | faker:lastName  |
      | toFirstName   | faker:firstName |
      | toLastName    | faker:lastName  |
    And Create a lead with company "${lead.company}" first name "${fromFirstName}" last name "${fromLastName}" and save the id as "fromLeadId"
    And Create a lead with company "${lead.company}" first name "${toFirstName}" last name "${toLastName}" and save the id as "toLeadId"
    When Click on the "Leads" tab
    And Click on the "Merge Leads" shortcut
    And Select the From record "${fromLeadId}" using "Find Leads"
    And Select the To record "${toLeadId}" using "Find Leads"
    And Click on the Merge button and accept the confirmation
    Then Verify the page title contains "View Lead"
    And Verify the lead first name contains "${toFirstName}"
    When Click on the "Find Leads" shortcut
    And Search the record by id "${fromLeadId}" using "Find Leads"
    Then Verify no records are displayed
