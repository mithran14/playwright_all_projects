@contact @regression
Feature: Contacts in Leaftaps CRM

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"

  @TC008 @smoke
  Scenario: TC008 Create contact with title, department and email
    Given Load test data "contact" from "leaftapsCrudData.json"
    And Generate test data
      | firstName | faker:firstName |
      | lastName  | faker:lastName  |
      | title     | faker:jobRole   |
      | email     | faker:email     |
    When Click on the "Contacts" tab
    And Click on the "Create Contact" shortcut
    And Enter contact first name as "${firstName}"
    And Enter contact last name as "${lastName}"
    And Enter contact title as "${title}"
    And Enter contact department as "${contact.department}"
    And Enter contact email as "${email}"
    And Click on the Create Contact button
    Then Verify the section header contains "View Contact"
    And Verify the contact name contains "${firstName} ${lastName}"

  @TC013 @crud
  Scenario: TC013 Edit last name, title and department of a contact
    Given Load test data "contact" from "leaftapsCrudData.json"
    And Generate test data
      | firstName       | faker:firstName |
      | lastName        | faker:lastName  |
      | updatedLastName | ${lastName}Upd  |
    And Create a contact with first name "${firstName}" last name "${lastName}" and save the id as "contactId"
    When Click on the "Contacts" tab
    And Click on the "Find Contacts" shortcut
    And Search the record by id "${contactId}" using "Find Contacts"
    And Open the record "${contactId}" from the search results
    And Click on the Edit link
    And Update contact last name as "${updatedLastName}"
    And Update contact title as "${contact.updatedTitle}"
    And Update contact department as "${contact.updatedDepartment}"
    And Click on the Update button
    Then Verify the contact name contains "${firstName} ${updatedLastName}"
    And Verify the contact title contains "${contact.updatedTitle}"
    And Verify the contact department contains "${contact.updatedDepartment}"

  # Leaftaps has no Delete for contacts; Deactivate removes the contact from Find Contacts
  @TC014 @crud
  Scenario: TC014 Deactivate a contact and verify it is no longer found
    Given Generate test data
      | firstName | faker:firstName |
      | lastName  | faker:lastName  |
    And Create a contact with first name "${firstName}" last name "${lastName}" and save the id as "contactId"
    When Click on the Deactivate Contact link
    Then Verify the warning message contains "deactivated"
    When Click on the "Find Contacts" shortcut
    And Search the record by id "${contactId}" using "Find Contacts"
    Then Verify no records are displayed

  @TC015 @crud
  Scenario: TC015 Merge two contacts and verify the From contact is removed
    Given Generate test data
      | fromFirstName | faker:firstName |
      | fromLastName  | faker:lastName  |
      | toFirstName   | faker:firstName |
      | toLastName    | faker:lastName  |
    And Create a contact with first name "${fromFirstName}" last name "${fromLastName}" and save the id as "fromContactId"
    And Create a contact with first name "${toFirstName}" last name "${toLastName}" and save the id as "toContactId"
    When Click on the "Contacts" tab
    And Click on the "Merge Contacts" shortcut
    And Select the From record "${fromContactId}" using "Find Contacts"
    And Select the To record "${toContactId}" using "Find Contacts"
    And Click on the Merge button and accept the confirmation
    Then Verify the section header contains "View Contact"
    And Verify the contact name contains "${toFirstName} ${toLastName}"
    When Click on the "Find Contacts" shortcut
    And Search the record by id "${fromContactId}" using "Find Contacts"
    Then Verify no records are displayed
