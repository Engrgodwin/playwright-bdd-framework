@smoke
Feature: Login

    Scenario: Successful login
        Given I open Saucedemo
        When I login with valid credentials
        Then I should land on product page

    Scenario: Invalid login
        When I login with invalid credentials
        Then I should see error message
    Scenario: Locked out user
        When I login with locked out user credentials
        Then I should see locked out error message