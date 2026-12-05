@S0003 @S0003R5
Feature: S0003R5 - ingest candidates
  When a user scans a project folder without requesting a preview, AIDDbrain shall ingest each candidate and report its outcome.

  Scenario: ingest a batch with a failure
    Given a folder contains a new document, a changed active source, and an active source with no baseline
    And a second new document has invalid UTF-8 encoding
    When the user scans the folder
    Then the wiki cites the three valid sources at their original paths
    And the user does not have to select a source
    And the report gives the outcome for each candidate and the reason for the failed ingestion
