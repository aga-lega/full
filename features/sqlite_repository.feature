Feature: SQLite repository

  Scenario: Persist a localized vehicle
    Given a SQLite fleet repository
    And my fleet
    And a vehicle
    And I have registered this vehicle into my fleet
    And a location
    When I park my vehicle at this location
    Then the known location of my vehicle should verify this location
