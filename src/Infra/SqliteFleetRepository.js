import path from "node:path";

import { Fleet } from "../Domain/Fleet.js";
import { FleetNotFoundError } from "../Domain/errors.js";

const originalEmitWarning = process.emitWarning;
process.emitWarning = function emitWarningWithoutSqliteNoise(warning, ...args) {
  const message = typeof warning === "string" ? warning : warning?.message;
  const type = typeof args[0] === "string" ? args[0] : args[0]?.type;

  if (type === "ExperimentalWarning" && message?.includes("SQLite")) {
    return undefined;
  }

  return originalEmitWarning.call(this, warning, ...args);
};
const { DatabaseSync } = await import("node:sqlite");
process.emitWarning = originalEmitWarning;

export class SqliteFleetRepository {
  constructor(databasePath) {
    this.databasePath = databasePath;
    this.database = new DatabaseSync(databasePath);
  }

  migrate() {
    this.database.exec(`
      create table if not exists fleets (
        id text primary key,
        user_id text not null
      );

      create table if not exists fleet_vehicles (
        fleet_id text not null references fleets(id) on delete cascade,
        plate_number text not null,
        latitude real,
        longitude real,
        altitude real,
        primary key (fleet_id, plate_number)
      );
    `);
  }

  async save(fleet) {
    const state = fleet.toState();
    const saveFleet = this.database.prepare(`
      insert into fleets (id, user_id)
      values (?, ?)
      on conflict (id) do update set user_id = excluded.user_id
    `);
    const deleteVehicles = this.database.prepare(
      "delete from fleet_vehicles where fleet_id = ?",
    );
    const saveVehicle = this.database.prepare(`
      insert into fleet_vehicles
        (fleet_id, plate_number, latitude, longitude, altitude)
      values (?, ?, ?, ?, ?)
    `);
    try {
      this.database.exec("begin");
      saveFleet.run(state.id, state.userId);
      deleteVehicles.run(state.id);

      for (const vehicle of state.vehicles) {
        saveVehicle.run(
          state.id,
          vehicle.plateNumber,
          vehicle.location?.latitude ?? null,
          vehicle.location?.longitude ?? null,
          vehicle.location?.altitude ?? null,
        );
      }

      this.database.exec("commit");
    } catch (error) {
      this.database.exec("rollback");
      throw error;
    }
  }

  async get(fleetId) {
    const fleet = this.database
      .prepare("select id, user_id from fleets where id = ?")
      .get(String(fleetId));

    if (!fleet) {
      throw new FleetNotFoundError(fleetId);
    }

    const vehicles = this.database
      .prepare(
        `
          select plate_number, latitude, longitude, altitude
          from fleet_vehicles
          where fleet_id = ?
          order by plate_number
        `,
      )
      .all(String(fleetId));

    return Fleet.fromState({
      id: fleet.id,
      userId: fleet.user_id,
      vehicles: vehicles.map((vehicle) => ({
        plateNumber: vehicle.plate_number,
        location:
          vehicle.latitude === null || vehicle.longitude === null
            ? null
            : {
                latitude: vehicle.latitude,
                longitude: vehicle.longitude,
                altitude: vehicle.altitude,
              },
      })),
    });
  }

  close() {
    this.database.close();
  }

  static fromFile(databasePath) {
    const repository = new SqliteFleetRepository(path.resolve(databasePath));
    repository.migrate();
    return repository;
  }

  static inMemory() {
    const repository = new SqliteFleetRepository(":memory:");
    repository.migrate();
    return repository;
  }
}
