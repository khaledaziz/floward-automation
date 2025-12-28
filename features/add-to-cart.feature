Feature: Adding items to cart

  Scenario: Add item to cart from home page
    Given I select location
      | country      | city  |
      | Saudi Arabia | Riyadh |
    When I click continue with the selected location
    And I click on first item in home page
    And I click add to the cart
    Then product added page should be displayed 