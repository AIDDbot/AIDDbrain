@S0003 @S0003R4
Feature: S0003R4 - reject invalid input
  If the folder or the reference commit is invalid, then AIDDbrain shall return an error.

  Scenario: reject invalid input
    Given a folder is outside the project or the reference commit is invalid
    When the user requests a scan
    Then the scan reports an error
