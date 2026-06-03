import { setWorldConstructor } from "@cucumber/cucumber";
import assert from "node:assert/strict";

import {
  CreateFleetCommand,
  CreateFleetHandler,
} from "../../src/App/commands/CreateFleet.js";
import {
  LocalizeVehicleCommand,
  LocalizeVehicleHandler,
} from "../../src/App/commands/LocalizeVehicle.js";
import {
  RegisterVehicleCommand,
  RegisterVehicleHandler,
} from "../../src/App/commands/RegisterVehicle.js";
import {
  GetVehicleLocationHandler,
  GetVehicleLocationQuery,
} from "../../src/App/queries/GetVehicleLocation.js";
import {
  IsVehicleRegisteredHandler,
  IsVehicleRegisteredQuery,
} from "../../src/App/queries/IsVehicleRegistered.js";
import { InMemoryFleetRepository } from "../../src/Infra/InMemoryFleetRepository.js";

class FleetWorld {
  constructor() {
    this.repository = new InMemoryFleetRepository();
    this.myUserId = "user-1";
    this.otherUserId = "user-2";
    this.myFleetId = null;
    this.otherFleetId = null;
    this.vehiclePlateNumber = "AA-123-AA";
    this.location = { latitude: 48.8566, longitude: 2.3522, altitude: 35 };
    this.lastError = null;
  }

  async createFleet(userId) {
    return new CreateFleetHandler(this.repository).handle(
      new CreateFleetCommand(userId),
    );
  }

  async registerVehicle(fleetId = this.myFleetId) {
    return new RegisterVehicleHandler(this.repository).handle(
      new RegisterVehicleCommand(fleetId, this.vehiclePlateNumber),
    );
  }

  async parkVehicle(fleetId = this.myFleetId) {
    return new LocalizeVehicleHandler(this.repository).handle(
      new LocalizeVehicleCommand(
        fleetId,
        this.vehiclePlateNumber,
        this.location.latitude,
        this.location.longitude,
        this.location.altitude,
      ),
    );
  }

  async captureError(action) {
    this.lastError = null;

    try {
      await action();
    } catch (error) {
      this.lastError = error;
    }
  }

  async assertVehicleIsRegistered() {
    const isRegistered = await new IsVehicleRegisteredHandler(
      this.repository,
    ).handle(
      new IsVehicleRegisteredQuery(this.myFleetId, this.vehiclePlateNumber),
    );

    assert.equal(isRegistered, true);
  }

  async assertVehicleLocationMatches() {
    const location = await new GetVehicleLocationHandler(
      this.repository,
    ).handle(
      new GetVehicleLocationQuery(this.myFleetId, this.vehiclePlateNumber),
    );

    assert.deepEqual(location.toJSON(), this.location);
  }
}

setWorldConstructor(FleetWorld);
