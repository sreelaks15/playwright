Feature: ecommerce application testing
Scenario: Buy a product
    Given login the application with "standard_user" and "secret_sauce"
    When user select a "Sauce Labs Bike Light" and add to cart
    Then verify the "Sauce Labs Bike Light" added in the cart is correct
    When enter valid user details "Sreelakshmi","S","695011" and proceed to checkout
    Then verify the order is placed correctly and confirmation message is displayed and user logout from the application

Scenario: Checking negative scenario
    Given login the application with "standard_user" and "secret_sauce"
    When user select a "Sauce Labs Bike Light" and add to cart
    Then verify the "Sauce Labs Bike Light" added in the cart is correct
    When enter user details "","S","695011" and proceed to checkout
    Then verify the error message "Error: First Name is required" is displayed
    
    