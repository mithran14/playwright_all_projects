@account @regression
Feature: Accounts in Leaftaps CRM

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"

  @TC007 @smoke
  Scenario: TC007 Create account with industry and ownership
    Given Load test data "account" from "leaftapsCrudData.json"
    And Generate test data
      | accountName | faker:uniqueTitle |
      | description | faker:description |
      | employees   | faker:employees   |
    When Click on the "Accounts" tab
    And Click on the "Create Account" shortcut
    And Enter account name as "${accountName}"
    And Enter account description as "${description}"
    And Select account industry as "${account.industry}"
    And Select account ownership as "${account.ownership}"
    And Enter number of employees as "${employees}"
    And Click on the Create Account button
    Then Verify the section header contains "Account Details"
    And Verify the account "${accountName}" is displayed

  @TC010 @crud
  Scenario: TC010 Edit account name and description
    Given Load test data "account" from "leaftapsCrudData.json"
    And Generate test data
      | accountName        | faker:uniqueTitle  |
      | updatedAccountName | ${accountName} Upd |
    And Create an account named "${accountName}" and save the id as "accountId"
    When Click on the "Accounts" tab
    And Click on the "Find Accounts" shortcut
    And Search the record by id "${accountId}" using "Find Accounts"
    And Open the record "${accountId}" from the search results
    And Click on the Edit link
    And Enter account name as "${updatedAccountName}"
    And Enter account description as "${account.updatedDescription}"
    And Click on the Save button
    Then Verify the section header contains "Account Details"
    And Verify the account "${updatedAccountName}" is displayed

  # Leaftaps has no Delete for accounts; Deactivate removes the account from Find Accounts
  @TC011 @crud
  Scenario: TC011 Deactivate an account and verify it is no longer found
    Given Generate test data
      | accountName | faker:uniqueTitle |
    And Create an account named "${accountName}" and save the id as "accountId"
    When Click on the Deactivate Account link
    Then Verify the warning message contains "This account was deactivated"
    When Click on the "Find Accounts" shortcut
    And Search the record by id "${accountId}" using "Find Accounts"
    Then Verify no records are displayed

  @TC012 @crud
  Scenario: TC012 Merge two accounts and verify the From account is removed
    Given Generate test data
      | fromAccountName | faker:uniqueTitle |
      | toAccountName   | faker:uniqueTitle |
    And Create an account named "${fromAccountName}" and save the id as "fromAccountId"
    And Create an account named "${toAccountName}" and save the id as "toAccountId"
    When Click on the "Accounts" tab
    And Click on the "Merge Accounts" shortcut
    And Select the From record "${fromAccountId}" using "Find Accounts"
    And Select the To record "${toAccountId}" using "Find Accounts"
    And Click on the Merge button and accept the confirmation
    Then Verify the section header contains "Account Details"
    And Verify the account "${toAccountName}" is displayed
    When Click on the "Find Accounts" shortcut
    And Search the record by id "${fromAccountId}" using "Find Accounts"
    Then Verify no records are displayed
