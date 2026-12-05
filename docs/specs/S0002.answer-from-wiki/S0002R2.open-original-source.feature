@S0002 @S0002R2
Feature: S0002R2 - Open the original source
  Scenario: Open a citation to a file with spaces in its name
    Given the wiki statement cites the original file "docs/decisions/Billing policy.md"
    When the user opens the citation from the answer in Codex CLI
    Then the citation opens that original file
    And the file supports the answer
