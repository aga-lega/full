import { Vehicle } from "../../Domain/Vehicle.js";

export class RegisterVehicleCommand {
  constructor(fleetId, vehiclePlateNumber) {
    this.fleetId = fleetId;
    this.vehiclePlateNumber = vehiclePlateNumber;
  }
}

export class RegisterVehicleHandler {
  constructor(fleetRepository) {
    this.fleetRepository = fleetRepository;
  }

  async handle(command) {
    const fleet = await this.fleetRepository.get(command.fleetId);
    fleet.registerVehicle(new Vehicle(command.vehiclePlateNumber));
    await this.fleetRepository.save(fleet);
  }
}
