Feature: SwagLabs Login using Scenario Outline

  Scenario Outline: SwagLabs Login with different users and invalid users

    Given the user opens the SwagLabs application
    When the user provides username "<username>"
    And the user provides password "<password>"
    And the user clicks on login button
    Then the user should get the login result

    Examples:
      | username                | password         |
      | standard_user            | secret_sauce      |
      | problem_user             | secret_sauce      |
      | performance_glitch_user  | secret_sauce      |
      | invalid_user             | invalid_password |
      | standard_user            | wrong_password   |
      |                           |                  |
