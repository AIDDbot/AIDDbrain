@S0002 @S0002R4
Feature: S0002R4 - Report an unverifiable citation
  Scenario: The original file is unavailable
    Given the wiki records the invoice cancellation decision
    And the original source file is unavailable
    When the user asks when a customer can cancel an invoice
    Then the response reports that the citation cannot be verified
  Scenario: The citation points outside the project
    Given the wiki records the invoice cancellation decision
    And its citation resolves outside the project root through a symbolic link
    When the user asks when a customer can cancel an invoice
    Then the response reports that the citation cannot be verified
    And the skill does not read the file outside the project
  Scenario: The original file does not support the wiki statement
    Given the wiki records the invoice cancellation decision
    And the original source only describes how to download an invoice
    When the user asks when a customer can cancel an invoice
    Then the response reports that the citation cannot be verified
    And the response omits that citation
