@S0002 @S0002R3
Feature: S0002R3 - Report missing evidence
  Scenario: Ask a question the wiki cannot answer
    Given the wiki contains no statement about refund deadlines
    When the user asks about refund deadlines
    Then the response reports that the wiki has insufficient information
