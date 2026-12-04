@S0003 @S0003R3
Feature: S0003R3 - preserve sources
  When a user scans a project folder, AIDDbrain shall skip closed sources and leave project files unchanged.

  Scenario: preserve sources
    Given a folder contains a closed source and a link outside the project
    When the user scans the folder
    Then the report excludes both entries and the project files stay unchanged
