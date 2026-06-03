import {
  VehicleAlreadyParkedAtLocationError,
  VehicleAlreadyRegisteredError,
  VehicleNotRegisteredError,
} from "./errors.js";
import { Location } from "./Location.js";
import { Vehicle } from "./Vehicle.js";

export class Fleet {
  constructor(id, userId, vehicles = []) {
    if (!id) {
      throw new Error("Fleet id is required");
    }

    if (!userId) {
      throw new Error("User id is required");
    }

    this.id = String(id);
    this.userId = String(userId);
    this.vehicles = new Map();

    for (const vehicleState of vehicles) {
      const vehicle = new Vehicle(vehicleState.plateNumber);
      const location = vehicleState.location
        ? new Location(
            vehicleState.location.latitude,
            vehicleState.location.longitude,
            vehicleState.location.altitude,
          )
        : null;

      this.vehicles.set(vehicle.plateNumber, { vehicle, location });
    }
  }

  registerVehicle(vehicle) {
    if (this.vehicles.has(vehicle.plateNumber)) {
      throw new VehicleAlreadyRegisteredError(this.id, vehicle.plateNumber);
    }

    this.vehicles.set(vehicle.plateNumber, { vehicle, location: null });
  }

  parkVehicle(vehicle, location) {
    const knownVehicle = this.vehicles.get(vehicle.plateNumber);

    if (!knownVehicle) {
      throw new VehicleNotRegisteredError(this.id, vehicle.plateNumber);
    }

    if (knownVehicle.location?.equals(location)) {
      throw new VehicleAlreadyParkedAtLocationError(vehicle.plateNumber);
    }

    knownVehicle.location = location;
  }

  hasVehicle(vehicle) {
    return this.vehicles.has(vehicle.plateNumber);
  }

  locationOf(vehicle) {
    return this.vehicles.get(vehicle.plateNumber)?.location ?? null;
  }

  toState() {
    return {
      id: this.id,
      userId: this.userId,
      vehicles: this.vehicles
        .values()
        .map(({ vehicle, location }) => ({
          plateNumber: vehicle.plateNumber,
          location: location ? location.toJSON() : null,
        }))
        .toArray(),
    };
  }

  static create(id, userId) {
    return new Fleet(id, userId);
  }

  static fromState(state) {
    return new Fleet(state.id, state.userId, state.vehicles);
  }
}
