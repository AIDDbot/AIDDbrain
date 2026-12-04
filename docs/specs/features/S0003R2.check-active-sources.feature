@S0003 @S0003R2
Feature: S0003R2 - check active sources
  When the folder contains active sources, AIDDbrain shall compare their contents with the supplied Git commit and report changes and sources without a baseline.

  Scenario: check active sources
    Given active documents have changed, stayed the same, or have no baseline
    When the user scans the folder with a reference commit
    Then the report identifies changed documents and documents with no baseline
