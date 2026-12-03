@S0001 @S0001R3
Feature: S0001R3 - Index a page
  Scenario: Rebuild the index
    Given an existing wiki page for another topic
    When the skill records a decision on a new page
    Then the index links to both pages in file name order
