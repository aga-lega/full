import { Vehicle } from "../../Domain/Vehicle.js";

export class IsVehicleRegisteredQuery {
  constructor(fleetId, vehiclePlateNumber) {
    this.fleetId = fleetId;
    this.vehiclePlateNumber = vehiclePlateNumber;
  }
}

export class IsVehicleRegisteredHandler {
  constructor(fleetRepository) {
    this.fleetRepository = fleetRepository;
  }

  async handle(query) {
    const fleet = await this.fleetRepository.get(query.fleetId);
    return fleet.hasVehicle(new Vehicle(query.vehiclePlateNumber));
  }
}
