@e2e @regression
Feature: End to end flows in Leaftaps CRM

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"

  @TC009 @lead
  Scenario: TC009 E2E - Lead create, find, update and delete
    Given Load test data "lead" from "leaftapsCrudData.json"
    And Generate test data
      | firstName | faker:firstName |
      | lastName  | faker:lastName  |
    # Create Lead
    When Click on the "Leads" tab
    And Click on the "Create Lead" shortcut
    And Enter lead company name as "${lead.company}"
    And Enter lead first name as "${firstName}"
    And Enter lead last name as "${lastName}"
    And Select lead source as "${lead.source}"
    And Click on the Create Lead button
    Then Verify the lead first name contains "${firstName}"
    When Save the lead id as "leadId"
    # Find Lead
    And Click on the "Find Leads" shortcut
    And Search the record by id "${leadId}" using "Find Leads"
    And Open the record "${leadId}" from the search results
    Then Verify the lead first name contains "${firstName}"
    # Update Lead
    When Click on the Edit link
    And Update lead company name as "${lead.updatedCompany}"
    And Update lead title as "${lead.updatedTitle}"
    And Click on the Update button
    Then Verify the lead company name contains "${lead.updatedCompany}"
    And Verify the lead title contains "${lead.updatedTitle}"
    # Delete Lead
    When Click on the Delete link
    Then Verify the page title contains "My Leads"
    # Verify Lead is removed
    When Click on the "Find Leads" shortcut
    And Search the record by id "${leadId}" using "Find Leads"
    Then Verify no records are displayed

  @TC018 @account
  Scenario: TC018 E2E - Account create, find, update and deactivate
    Given Load test data "account" from "leaftapsCrudData.json"
    And Generate test data
      | accountName        | faker:uniqueTitle  |
      | updatedAccountName | ${accountName} Upd |
    # Create Account
    When Click on the "Accounts" tab
    And Click on the "Create Account" shortcut
    And Enter account name as "${accountName}"
    And Select account industry as "${account.industry}"
    And Select account ownership as "${account.ownership}"
    And Click on the Create Account button
    Then Verify the account "${accountName}" is displayed
    When Save the id of account "${accountName}" as "accountId"
    # Find Account
    And Click on the "Find Accounts" shortcut
    And Search the record by id "${accountId}" using "Find Accounts"
    And Open the record "${accountId}" from the search results
    Then Verify the account "${accountName}" is displayed
    # Update Account
    When Click on the Edit link
    And Enter account name as "${updatedAccountName}"
    And Enter account description as "${account.updatedDescription}"
    And Click on the Save button
    Then Verify the account "${updatedAccountName}" is displayed
    # Deactivate Account
    When Click on the Deactivate Account link
    Then Verify the warning message contains "This account was deactivated"
    # Verify Account is removed
    When Click on the "Find Accounts" shortcut
    And Search the record by id "${accountId}" using "Find Accounts"
    Then Verify no records are displayed

  @TC019 @contact
  Scenario: TC019 E2E - Contact create, find, update and deactivate
    Given Load test data "contact" from "leaftapsCrudData.json"
    And Generate test data
      | firstName       | faker:firstName |
      | lastName        | faker:lastName  |
      | updatedLastName | ${lastName}Upd  |
    # Create Contact
    When Click on the "Contacts" tab
    And Click on the "Create Contact" shortcut
    And Enter contact first name as "${firstName}"
    And Enter contact last name as "${lastName}"
    And Enter contact department as "${contact.department}"
    And Click on the Create Contact button
    Then Verify the contact name contains "${firstName} ${lastName}"
    When Save the contact id as "contactId"
    # Find Contact
    And Click on the "Find Contacts" shortcut
    And Search the record by id "${contactId}" using "Find Contacts"
    And Open the record "${contactId}" from the search results
    Then Verify the contact name contains "${firstName} ${lastName}"
    # Update Contact
    When Click on the Edit link
    And Update contact last name as "${updatedLastName}"
    And Update contact title as "${contact.updatedTitle}"
    And Update contact department as "${contact.updatedDepartment}"
    And Click on the Update button
    Then Verify the contact name contains "${firstName} ${updatedLastName}"
    And Verify the contact department contains "${contact.updatedDepartment}"
    # Deactivate Contact
    When Click on the Deactivate Contact link
    Then Verify the warning message contains "deactivated"
    # Verify Contact is removed
    When Click on the "Find Contacts" shortcut
    And Search the record by id "${contactId}" using "Find Contacts"
    Then Verify no records are displayed

  # Leaftaps has no Delete or Deactivate for opportunities, so the flow ends after the update
  @TC020 @opportunity
  Scenario: TC020 E2E - Opportunity create, find and update
    Given Load test data "opportunity" from "leaftapsCrudData.json"
    And Generate test data
      | accountName            | faker:uniqueTitle      |
      | opportunityName        | faker:uniqueCourseName |
      | updatedOpportunityName | ${opportunityName} Upd |
    And Create an account named "${accountName}" and save the id as "accountId"
    # Create Opportunity
    When Click on the "Opportunities" tab
    And Click on the "Create Opportunity" shortcut
    And Enter opportunity name as "${opportunityName}"
    And Enter opportunity account id as "${accountId}"
    And Select opportunity stage as "${opportunity.stage}"
    And Enter opportunity amount as "${opportunity.amount}"
    And Enter opportunity close date as "${opportunity.closeDate}"
    And Click on the Create Opportunity button
    Then Verify the opportunity name contains "${opportunityName}"
    # Find Opportunity
    When Click on the "Find Opportunities" shortcut
    And Search the opportunity by name "${opportunityName}"
    And Open the opportunity "${opportunityName}" from the search results
    Then Verify the opportunity name contains "${opportunityName}"
    # Update Opportunity
    When Click on the Edit link
    And Update opportunity name as "${updatedOpportunityName}"
    And Update opportunity stage as "${opportunity.updatedStage}"
    And Update opportunity amount as "${opportunity.updatedAmount}"
    And Enter opportunity change note as "${opportunity.changeNote}"
    And Click on the Update button
    Then Verify the opportunity name contains "${updatedOpportunityName}"
    And Verify the opportunity stage contains "${opportunity.updatedStage}"
    And Verify the opportunity amount is "${opportunity.updatedAmount}"
    # Verify updated Opportunity is found by new name
    When Click on the "Find Opportunities" shortcut
    And Search the opportunity by name "${updatedOpportunityName}"
    And Open the opportunity "${updatedOpportunityName}" from the search results
    Then Verify the opportunity account contains "${accountName}"

  @TC021
  Scenario: TC021 E2E - Account, contact and opportunity
    Given Load test data "contact" from "leaftapsCrudData.json"
    And Load test data "opportunity" from "leaftapsCrudData.json"
    And Generate test data
      | accountName     | faker:uniqueTitle      |
      | firstName       | faker:firstName        |
      | lastName        | faker:lastName         |
      | opportunityName | faker:uniqueCourseName |
    # Create Account
    When Create an account named "${accountName}" and save the id as "accountId"
    Then Verify the account "${accountName}" is displayed
    # Create Contact for the Account
    When Click on the "Contacts" tab
    And Click on the "Create Contact" shortcut
    And Enter contact first name as "${firstName}"
    And Enter contact last name as "${lastName}"
    And Enter contact department as "${contact.department}"
    And Enter contact account id as "${accountId}"
    And Click on the Create Contact button
    Then Verify the contact name contains "${firstName} ${lastName}"
    When Save the contact id as "contactId"
    # Create Opportunity for the Account and Contact
    And Click on the "Opportunities" tab
    And Click on the "Create Opportunity" shortcut
    And Enter opportunity name as "${opportunityName}"
    And Enter opportunity account id as "${accountId}"
    And Enter opportunity contact id as "${contactId}"
    And Select opportunity stage as "${opportunity.stage}"
    And Enter opportunity amount as "${opportunity.amount}"
    And Enter opportunity close date as "${opportunity.closeDate}"
    And Click on the Create Opportunity button
    Then Verify the opportunity name contains "${opportunityName}"
    And Verify the opportunity account contains "${accountName}"
    # Move Opportunity to next stage
    When Click on the Edit link
    And Update opportunity stage as "${opportunity.updatedStage}"
    And Update opportunity amount as "${opportunity.updatedAmount}"
    And Enter opportunity change note as "${opportunity.changeNote}"
    And Click on the Update button
    Then Verify the opportunity stage contains "${opportunity.updatedStage}"
    And Verify the opportunity amount is "${opportunity.updatedAmount}"
