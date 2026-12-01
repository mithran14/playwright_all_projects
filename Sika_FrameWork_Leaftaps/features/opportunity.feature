@opportunity @regression
Feature: Opportunities in Leaftaps CRM

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"
    And Load test data "opportunity" from "leaftapsCrudData.json"
    And Generate test data
      | accountName     | faker:uniqueTitle      |
      | opportunityName | faker:uniqueCourseName |
      | description     | faker:description      |

  @TC016 @crud
  Scenario: TC016 Create an opportunity for an existing account
    Given Create an account named "${accountName}" and save the id as "accountId"
    When Click on the "Opportunities" tab
    And Click on the "Create Opportunity" shortcut
    And Enter opportunity name as "${opportunityName}"
    And Enter opportunity account id as "${accountId}"
    And Select opportunity stage as "${opportunity.stage}"
    And Select opportunity type as "${opportunity.type}"
    And Enter opportunity amount as "${opportunity.amount}"
    And Enter opportunity close date as "${opportunity.closeDate}"
    And Enter opportunity description as "${description}"
    And Click on the Create Opportunity button
    Then Verify the page title contains "View Opportunity"
    And Verify the opportunity name contains "${opportunityName}"
    And Verify the opportunity account contains "${accountName}"
    And Verify the opportunity stage contains "${opportunity.stage}"
    And Verify the opportunity amount is "${opportunity.amount}"

  @TC017 @crud
  Scenario: TC017 Edit stage, amount and next step of an opportunity
    Given Create an account named "${accountName}" and save the id as "accountId"
    And Create an opportunity named "${opportunityName}" for account "${accountId}" with amount "${opportunity.amount}" and close date "${opportunity.closeDate}"
    When Click on the "Opportunities" tab
    And Click on the "Find Opportunities" shortcut
    And Search the opportunity by name "${opportunityName}"
    And Open the opportunity "${opportunityName}" from the search results
    And Click on the Edit link
    And Update opportunity stage as "${opportunity.updatedStage}"
    And Update opportunity amount as "${opportunity.updatedAmount}"
    And Update opportunity next step as "${opportunity.updatedNextStep}"
    And Enter opportunity change note as "${opportunity.changeNote}"
    And Click on the Update button
    Then Verify the opportunity stage contains "${opportunity.updatedStage}"
    And Verify the opportunity amount is "${opportunity.updatedAmount}"
    And Verify the opportunity next step contains "${opportunity.updatedNextStep}"
