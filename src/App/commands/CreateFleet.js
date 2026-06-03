import { randomUUID } from "node:crypto";
import { Fleet } from "../../Domain/Fleet.js";

export class CreateFleetCommand {
  constructor(userId, fleetId = randomUUID()) {
    this.userId = userId;
    this.fleetId = fleetId;
  }
}

export class CreateFleetHandler {
  constructor(fleetRepository) {
    this.fleetRepository = fleetRepository;
  }

  async handle(command) {
    const fleet = Fleet.create(command.fleetId, command.userId);
    await this.fleetRepository.save(fleet);
    return fleet.id;
  }
}
