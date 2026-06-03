import { Location } from "../../Domain/Location.js";
import { Vehicle } from "../../Domain/Vehicle.js";

export class LocalizeVehicleCommand {
  constructor(
    fleetId,
    vehiclePlateNumber,
    latitude,
    longitude,
    altitude = null,
  ) {
    this.fleetId = fleetId;
    this.vehiclePlateNumber = vehiclePlateNumber;
    this.latitude = latitude;
    this.longitude = longitude;
    this.altitude = altitude;
  }
}

export class LocalizeVehicleHandler {
  constructor(fleetRepository) {
    this.fleetRepository = fleetRepository;
  }

  async handle(command) {
    const fleet = await this.fleetRepository.get(command.fleetId);
    fleet.parkVehicle(
      new Vehicle(command.vehiclePlateNumber),
      new Location(command.latitude, command.longitude, command.altitude),
    );
    await this.fleetRepository.save(fleet);
  }
}
