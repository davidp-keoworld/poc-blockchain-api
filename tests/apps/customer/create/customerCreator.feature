Feature: Customer creation test

    Scenario: Creates a customer with correct data
        Given Request comes with uuid "c4873ba6-0b67-469d-9c08-9e52c9708faa"
        Given Request comes with name "Carlos Torres"
        Given Request comes with email "carlostorres@gmail.com"
        When Customer creation service is called
        Then  Customer creation should be successful

    Scenario: Creates a customer with an existent id
        Given Request comes with uuid "c4873ba6-0b67-469d-9c08-9e52c9708faa"
        Given Request comes with name "Martha Lopez"
        Given Request comes with email "marthalopez@gmail.com"
        When Customer creation service is called
        Then Customer creation should fail and an error explaining that id is already created should show

    Scenario: Creates a customer with an invalid email
        Given Request comes with uuid "9ee702e7-e123-4cf6-9269-e98cf44210fb"
        Given Request comes with name "Pepito Perez"
        Given Request comes with email "p£pi†°p£π£z@gmail.com"
        When Customer creation service is called
        Then Customer creation should fail and an error explaining that email has an invalid character

    Scenario: Creates a customer with an invalid name length
        Given Request comes with uuid "05a5e837-c060-4281-bab5-634a0c5f9d80"
        Given Request comes with name "Constancia de la santísima trinidad Quiroga"
        Given Request comes with email "constanciaquiroga@gmail.com"
        When Customer creation service is called
        Then Customer creation should fail and an error explaining that name length is above thirty characters