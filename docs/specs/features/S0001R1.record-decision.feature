@S0001 @S0001R1
Feature: S0001R1 - Record a decision
  Scenario: Create and update a topic page
    Given a source with a project decision
    When the skill ingests the source twice with revised decision text
    Then one entry contains the revised decision
    And other entries and the source remain intact
