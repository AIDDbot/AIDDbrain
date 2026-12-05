@S0003 @S0003R3
Feature: S0003R3 - preserve sources
  When a user scans a project folder, AIDDbrain shall skip closed sources and preserve original documents.

  Scenario: preserve sources
    Given a folder contains a closed source and a link outside the project
    When the user scans the folder
    Then the scan excludes both entries
    And the original documents stay unchanged
