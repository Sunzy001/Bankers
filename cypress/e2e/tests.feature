
Feature: Globalsqa

    Scenario: Check site is available
        Given I am on the home page
        When  I click on Bank Manager login 
        And   I Add customer
        Then  I should see customer created successful
     