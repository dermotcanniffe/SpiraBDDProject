Feature: User Login

@SpiraID:45
  Scenario: Successful login with valid credentials
    Given the user is on the login page
    When they enter valid credentials
    Then they should see the dashboard