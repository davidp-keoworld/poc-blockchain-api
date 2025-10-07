Feature: Customer inactivation test

  Scenario: Inactivates a customer with an existent id
    Given Request comes with this uuid "c4873ba6-0b67-469d-9c08-9e52c9708faa"
    When Customer inactivation service is called
    Then Customer inactivation should be successful

  Scenario: Inactivates a customer with a non existent id
    Given Request comes with this uuid "8116038a-1567-48bf-8319-6b820a0f0057"
    When Customer inactivation service is called
    Then Customer inactivation should fail and an error explaining that id does not exists should show
