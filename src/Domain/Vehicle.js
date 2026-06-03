export class Vehicle {
  constructor(plateNumber) {
    const normalizedPlateNumber = String(plateNumber ?? "")
      .trim()
      .toUpperCase();

    if (normalizedPlateNumber.length === 0) {
      throw new Error("Vehicle plate number is required");
    }

    this.plateNumber = normalizedPlateNumber;
    Object.freeze(this);
  }

  equals(other) {
    return other instanceof Vehicle && this.plateNumber === other.plateNumber;
  }
}
