Feature: Bing Search

  Scenario: Search for Playwright keyword

    Given I open the Bing homepage
    When I enter "Playwright" into the search bar
    And I submit the search
    Then I should see search results related to "Playwright"