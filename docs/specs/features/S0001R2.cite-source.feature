@S0001 @S0001R2
Feature: S0001R2 - Cite a source
  Scenario: Cite a source with spaces in its path
    Given a project source with spaces in its path
    When the skill records the decision
    Then the citation on the decision line resolves to the original source
  Scenario: Reject an external source
    When the skill receives a path outside the project
    Then ingestion fails before it writes project data
