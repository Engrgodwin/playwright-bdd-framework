@regression
Feature: Cart

    Scenario: Add item to cart
        Given I login successfully
        When I add a product to cart
        Then I should see item in cart
    Scenario: Remove item from cart
        Given I login successfully
        And I add a product to cart
        When I remove the product from cart
        Then I should see the cart is empty