@sample
Feature: Sample - Create Lead in Leaftaps CRM
  Simplest style: login step by step and literal values written in the steps

  # Background runs before every scenario of this feature
  # Order of a run: BeforeAll hook -> Before hook -> Background -> Scenario -> After hook
  Background:
    Given Load the Leaftaps login page
    When Enter the username as "demoCSR"
    And Enter the password as "crmsfa"
    And Click on the Login button
    And Click on CRMSFA link

  @CreateLead @smoke
  Scenario: Verify create lead functionality in Leaftaps
    When Click on the "Leads" tab
    And Click on the "Create Lead" shortcut
    And Enter lead company name as "TestLeaf"
    And Enter lead first name as "Hari"
    And Enter lead last name as "R"
    And Enter lead title as "Testleaf Tester"
    And Click on the Create Lead button
    Then Verify the page title contains "View Lead"
    And Verify the lead first name contains "Hari"
    And Verify the lead company name contains "TestLeaf"
