@S0001 @S0001R6
Feature: Validate a page revision
  Scenario Outline: Reject revisions without changing the wiki
    Given a topic page with an existing source
    When a revision <problem>
    Then ingestion rejects the revision before publication
    Examples:
      | problem                         |
      | omits an existing citation      |
      | cites a file outside the project |
      | uses an outdated previous body  |
