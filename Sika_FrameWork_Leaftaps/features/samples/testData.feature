@sample
Feature: Sample - Test data from faker, JSON and saved ids
  Shows the three ways to get data into steps:
    1. Generate test data   -> faker values or text, read back as ${name}
    2. Load test data       -> one section of a JSON file in test-data, read back as ${section.key}
    3. Save ... id as       -> an id read from the page, read back as ${name}

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"

  @TestData
  Scenario: Create a contact, find it by its saved id and edit it
    # leaftapsCrudData.json -> "contact": { "department": "QA", "updatedTitle": "Test Lead", ... }
    Given Load test data "contact" from "leaftapsCrudData.json"
    # A row can use the rows above it: ${lastName}Upd
    And Generate test data
      | firstName       | faker:firstName |
      | lastName        | faker:lastName  |
      | email           | faker:email     |
      | updatedLastName | ${lastName}Upd  |
    When Click on the "Contacts" tab
    And Click on the "Create Contact" shortcut
    And Enter contact first name as "${firstName}"
    And Enter contact last name as "${lastName}"
    And Enter contact department as "${contact.department}"
    And Enter contact email as "${email}"
    And Click on the Create Contact button
    And Save the contact id as "contactId"
    And Click on the "Find Contacts" shortcut
    And Search the record by id "${contactId}" using "Find Contacts"
    And Open the record "${contactId}" from the search results
    And Click on the Edit link
    And Update contact last name as "${updatedLastName}"
    And Update contact title as "${contact.updatedTitle}"
    And Click on the Update button
    Then Verify the contact name contains "${firstName} ${updatedLastName}"
    And Verify the contact title contains "${contact.updatedTitle}"
    And Verify the contact department contains "${contact.department}"
