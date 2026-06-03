export class Location {
  constructor(latitude, longitude, altitude = null) {
    const lat = Number(latitude);
    const lng = Number(longitude);
    const alt = altitude === null ? null : Number(altitude);

    if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
      throw new Error("Latitude must be a number between -90 and 90");
    }

    if (!Number.isFinite(lng) || lng < -180 || lng > 180) {
      throw new Error("Longitude must be a number between -180 and 180");
    }

    if (alt !== null && !Number.isFinite(alt)) {
      throw new Error("Altitude must be a number when provided");
    }

    this.latitude = lat;
    this.longitude = lng;
    this.altitude = alt;
    Object.freeze(this);
  }

  equals(other) {
    return (
      other instanceof Location &&
      this.latitude === other.latitude &&
      this.longitude === other.longitude &&
      this.altitude === other.altitude
    );
  }

  toJSON() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      altitude: this.altitude,
    };
  }
}
