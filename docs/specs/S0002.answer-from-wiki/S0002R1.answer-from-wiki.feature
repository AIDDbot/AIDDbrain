@S0002 @S0002R1
Feature: S0002R1 - Answer from the wiki
  Scenario: Answer a question about an ingested decision
    Given the wiki records that customers can cancel an invoice before payment
    When the user asks when a customer can cancel an invoice
    Then the answer says that a customer can cancel the invoice before payment
