@S0003 @S0003R1
Feature: S0003R1 - find new sources
  When a user scans a project folder, AIDDbrain shall list unregistered and draft Markdown or plain-text documents directly in that folder.

  Scenario: find new sources
    Given a folder contains new and draft Markdown documents and a subfolder
    When the user scans the folder
    Then the report lists the new and draft documents directly in the folder
