@regression
Feature: Checkout

    Scenario: Complete checkout
        Given I login successfully
        And I add a product to cart
        When I checkout
        Then I should see order success message
    Scenario: Checkout with missing information
        Given I login successfully
        And I add a product to cart
        When I checkout with missing information
        Then I should see error message for missing information