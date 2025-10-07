Feature: Customer filter test

    Scenario: Finds a customer according to incoming
        Given Request comes with filter "{ uuid: 'c4873ba6-0b67-469d-9c08-9e52c9708faa' }"
        Given Request comes with orderBy "uuid"
        Given Request comes with orderType "ASC"
        Given Request comes with offset "0"
        Given Request comes with limit "1"
        When Customer find service is called
        Then Customer find should return matching data