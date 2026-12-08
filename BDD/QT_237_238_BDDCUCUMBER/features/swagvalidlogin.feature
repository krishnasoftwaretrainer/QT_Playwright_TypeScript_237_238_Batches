Feature: SwagLabs Login
  Scenario: User logs in successfully
    Given the user is on the SwagLabs login page
    When the user enters username "standard_user"
    And the user enters password "secret_sauce"
    And the user clicks the Login button
    Then the user should be logged into SwagLabs