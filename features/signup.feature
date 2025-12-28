Feature: User Signup

  Scenario: Sign up with valid data
    Given I select location
      | country      | city  |
      | Saudi Arabia | Riyadh |
    When I click continue with the selected location
    And I select "my account" tab
    And I click signin or create a new account
    And I enter the email "testrrrerdfetrer4345@test.com"
    And I click continue button
    And I enter the name "This is a test user2"
    And I enter the password "P@ssw0rd"
    And I click continue button
    And I click skip my birthdate
    And I enter the phone number "555624654"
    And I click continue button
    And I close the otp popup
    Then I should be in profile page

  Scenario: Sign in with valid data
    Given I select location
      | country | city          |
      | Egypt   | Greater Cairo |
    When I select "my account" tab
    And I click signin or create a new account
    And I enter the email "testrrrerdfetrer4345@test.com"
    And I click continue button
    And I enter the password "P@ssw0rd"
    And I click continue button
    And I close the otp popup
    Then I should be in profile page