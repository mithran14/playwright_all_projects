@sample
Feature: Sample - Scenario Outline with Examples
  The scenario runs once per Examples row; <column> is replaced by the row value

  Background:
    Given Login to Leaftaps CRM as "SALESMANAGER"

  @ScenarioOutline
  Scenario Outline: Create lead for <company> with source <source>
    When Click on the "Leads" tab
    And Click on the "Create Lead" shortcut
    And Enter lead company name as "<company>"
    And Enter lead first name as "<firstName>"
    And Enter lead last name as "<lastName>"
    And Select lead source as "<source>"
    And Select lead industry as "<industry>"
    And Click on the Create Lead button
    Then Verify the page title contains "View Lead"
    And Verify the lead first name contains "<firstName>"

    Examples:
      | company  | firstName | lastName | source      | industry          |
      | Testleaf | Arun      | Kumar    | Employee    | Computer Software |
      | Qeagle   | Priya     | Raj      | Direct Mail | Finance           |
