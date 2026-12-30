Feature: ecommerce application testing
    @positive @web
    Scenario: Buy a product
        Given login the application with "<username>" and "<password>"
        When user select a "<product>" and add to cart
        Then verify the "<product>" added in the cart is correct
        When enter valid user details "<firstname>","<lastname>","<zip>" and proceed to checkout
        Then verify the order is placed correctly and confirmation message is displayed and user logout from the application
        Examples:
            | username      | password     | product                  | firstname   | lastname | zip    |
            | standard_user | secret_sauce | Sauce Labs Bike Light    | Sreelakshmi | S        | 695011 |
            | standard_user | secret_sauce | Sauce Labs Fleece Jacket | Vyom        | Shaurya  | 695011 |
            | standard_user | secret_sauce | Sauce Labs Backpack      | Akhil       | V        | 695011 |

    @negative @web
    Scenario: Checking negative scenario
        Given login the application with "<username>" and "<password>"
        When user select a "<product>" and add to cart
        Then verify the "<product>" added in the cart is correct
        When enter user details "<firstname>","<lastname>","<zip>" and proceed to checkout
        Then verify the error message "<errormessage>" is displayed and verify the URL "<url>"

        Examples:
            | username      | password     | product                  | firstname | lastname | zip    | errormessage                  | url                                              |
            | standard_user | secret_sauce | Sauce Labs Bike Light    |           | S        | 695011 | Error: First Name is required | https://www.saucedemo.com/checkout-step-one.html |
            | standard_user | secret_sauce | Sauce Labs Fleece Jacket |           | Shaurya  | 695011 | Error: First Name is required | https://www.saucedemo.com/checkout-step-one.html |
            | standard_user | secret_sauce | Sauce Labs Backpack      | Akhil     |          | 695011 | Error: Last Name is required  | https://www.saucedemo.com/checkout-step-one.html |





