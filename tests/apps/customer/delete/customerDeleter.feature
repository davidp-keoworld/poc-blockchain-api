Feature: Customer deletion test

  Scenario: Deletes a customer with an existent id
    Given Request comes with an uuid "c4873ba6-0b67-469d-9c08-9e52c9708faa"
    When Customer deletion service is called
    Then Customer deletion should be successful

  Scenario: Deletes a customer with a non existent id
    Given Request comes with an uuid "8116038a-1567-48bf-8319-6b820a0f0057"
    When Customer deletion service is called
    Then Customer deletion should fail and an error explaining that id does not exists should show
