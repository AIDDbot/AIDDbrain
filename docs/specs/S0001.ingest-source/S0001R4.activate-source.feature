@S0001 @S0001R4
Feature: S0001R4 - Activate a source
  Scenario: Complete the first ingestion
    When the skill ingests a Draft source successfully
    Then the source status is Active
  Scenario: Recover from an index write failure
    Given a Draft source
    When publishing the index fails after the page is written
    Then the previous page and source status are preserved
