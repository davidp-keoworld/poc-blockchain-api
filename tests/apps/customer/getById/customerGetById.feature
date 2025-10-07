Feature: Customer find by id test

  Scenario: Finds a customer with an existent id
    Given Request comes with the uuid "c4873ba6-0b67-469d-9c08-9e52c9708faa"
    When Customer find by id service is called
    Then Customer filtered by id should be successful

  Scenario: Deletes a customer with a non existent id
    Given Request comes with the uuid "ca702b82-9e59-42a5-8c34-20ed1f98c17c"
    When Customer find by id service is called
    Then Customer filtered by id should fail and an error explaining that id does not exists should show
