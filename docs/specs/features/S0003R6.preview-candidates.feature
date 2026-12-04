@S0003 @S0003R6
Feature: S0003R6 - preview candidates
  When a user requests a scan preview, AIDDbrain shall report the candidates and leave project files unchanged.

  Scenario: preview a batch
    Given a folder contains new and changed documents and an active source with no baseline
    When the user requests a scan preview
    Then the report lists each candidate in its scan group
    And the wiki and source register stay unchanged
