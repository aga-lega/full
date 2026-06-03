import { Given, Then, When } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

import {
  VehicleAlreadyParkedAtLocationError,
  VehicleAlreadyRegisteredError,
} from "../../src/Domain/errors.js";
import { SqliteFleetRepository } from "../../src/Infra/SqliteFleetRepository.js";

Given("a SQLite fleet repository", function () {
  this.repository = SqliteFleetRepository.inMemory();
});

Given("my fleet", async function () {
  this.myFleetId = await this.createFleet(this.myUserId);
});

Given("the fleet of another user", async function () {
  this.otherFleetId = await this.createFleet(this.otherUserId);
});

Given("a vehicle", function () {
  this.vehiclePlateNumber = `AA-${randomUUID().slice(0, 6).toUpperCase()}`;
});

Given("a location", function () {
  this.location = { latitude: 48.8566, longitude: 2.3522, altitude: 35 };
});

Given("I have registered this vehicle into my fleet", async function () {
  await this.registerVehicle(this.myFleetId);
});

Given(
  "this vehicle has been registered into the other user's fleet",
  async function () {
    await this.registerVehicle(this.otherFleetId);
  },
);

Given("my vehicle has been parked into this location", async function () {
  await this.parkVehicle(this.myFleetId);
});

When("I register this vehicle into my fleet", async function () {
  await this.registerVehicle(this.myFleetId);
});

When("I try to register this vehicle into my fleet", async function () {
  await this.captureError(() => this.registerVehicle(this.myFleetId));
});

When("I park my vehicle at this location", async function () {
  await this.parkVehicle(this.myFleetId);
});

When("I try to park my vehicle at this location", async function () {
  await this.captureError(() => this.parkVehicle(this.myFleetId));
});

Then("this vehicle should be part of my vehicle fleet", async function () {
  await this.assertVehicleIsRegistered();
});

Then(
  "I should be informed this this vehicle has already been registered into my fleet",
  function () {
    assert.ok(this.lastError instanceof VehicleAlreadyRegisteredError);
  },
);

Then(
  "the known location of my vehicle should verify this location",
  async function () {
    await this.assertVehicleLocationMatches();
  },
);

Then(
  "I should be informed that my vehicle is already parked at this location",
  function () {
    assert.ok(this.lastError instanceof VehicleAlreadyParkedAtLocationError);
  },
);
