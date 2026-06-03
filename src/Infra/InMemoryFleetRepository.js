import { Fleet } from "../Domain/Fleet.js";
import { FleetNotFoundError } from "../Domain/errors.js";

export class InMemoryFleetRepository {
  constructor() {
    this.fleets = new Map();
  }

  async save(fleet) {
    this.fleets.set(fleet.id, fleet.toState());
  }

  async get(fleetId) {
    const state = this.fleets.get(String(fleetId));

    if (!state) {
      throw new FleetNotFoundError(fleetId);
    }

    return Fleet.fromState(state);
  }
}
