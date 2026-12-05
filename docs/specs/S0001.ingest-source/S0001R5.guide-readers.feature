@S0001 @S0001R5
Feature: Guide readers to the sources
  Scenario: Explain how citations work across two documents
    Given a wiki page that links to the data model
    When the skill ingests the answer-from-wiki specification
    Then the page distinguishes linking to a document from verifying its support for an answer
    And both links resolve to the original documents
    And repeating ingestion preserves one explanation and the original files
