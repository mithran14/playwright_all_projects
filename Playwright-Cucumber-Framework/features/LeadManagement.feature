Feature: LeafTaps Lead Management

  As a user
  I want to create a new lead
  So that I can manage customer information

  @smoke
  Scenario: Create a new lead successfully

    Given I launch the LeafTaps application

    When I login with valid credentials

    And I navigate to the Create Lead page

    And I create a lead with company "Testleaf", first name "Mari" and last name "Vignesh"

    Then the created lead should display company name "Testleaf"