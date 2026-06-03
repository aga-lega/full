export class DomainError extends Error {
  constructor(message) {
    super(message);
    this.name = new.target.name;
  }
}

export class VehicleAlreadyRegisteredError extends DomainError {
  constructor(fleetId, plateNumber) {
    super(
      `Vehicle ${plateNumber} has already been registered into fleet ${fleetId}`,
    );
  }
}

export class VehicleAlreadyParkedAtLocationError extends DomainError {
  constructor(plateNumber) {
    super(`Vehicle ${plateNumber} is already parked at this location`);
  }
}

export class VehicleNotRegisteredError extends DomainError {
  constructor(fleetId, plateNumber) {
    super(`Vehicle ${plateNumber} is not registered into fleet ${fleetId}`);
  }
}

export class FleetNotFoundError extends DomainError {
  constructor(fleetId) {
    super(`Fleet ${fleetId} was not found`);
  }
}
