import { Vehicle } from "../../Domain/Vehicle.js";

export class GetVehicleLocationQuery {
  constructor(fleetId, vehiclePlateNumber) {
    this.fleetId = fleetId;
    this.vehiclePlateNumber = vehiclePlateNumber;
  }
}

export class GetVehicleLocationHandler {
  constructor(fleetRepository) {
    this.fleetRepository = fleetRepository;
  }

  async handle(query) {
    const fleet = await this.fleetRepository.get(query.fleetId);
    return fleet.locationOf(new Vehicle(query.vehiclePlateNumber));
  }
}
