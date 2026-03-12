Feature: SauceDemo Login

  Scenario: Successful login
    Given user opens SauceDemo login page
    When user enters valid username and password
    Then user should be redirected to inventory page

  Scenario: Invalid password
    Given user opens SauceDemo login page
    When user enters valid username and invalid password
    Then error message should be displayed

  Scenario: Empty login
    Given user opens SauceDemo login page
    When user clicks login without credentials
    Then login validation error should appear