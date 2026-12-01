@sample
Feature: Sample - Create Account in Leaftaps CRM
  Login with a role from config/credentials.ts and a unique account name from faker

  Background:
    Given Login to Leaftaps CRM as "CSR"

  @CreateAccount @smoke
  Scenario: Verify account creation functionality in Leaftaps
    # faker:uniqueTitle adds a number, so the name can be searched for later
    Given Generate test data
      | accountName | faker:uniqueTitle |
    When Click on the "Accounts" tab
    And Click on the "Create Account" shortcut
    And Enter account name as "${accountName}"
    And Enter account description as "Selenium Automation Tester"
    And Enter number of employees as "50"
    And Enter site name as "Leaftaps"
    And Click on the Create Account button
    Then Verify the section header contains "Account Details"
    And Verify the account "${accountName}" is displayed
