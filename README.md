# backend-test

Two small JavaScript exercises are in this repository:

- fleet parking management, with DDD/CQRS boundaries;
- FizzBuzz.

I kept both in one project because they were part of the same backend exercise batch.

## Setup

```sh
npm install
```

The fleet CLI uses Node's built-in SQLite support, so use Node.js 22.5 or newer.

Default checks:

```sh
npm test
npm run lint
npx prettier --check .
```

`npm test` runs the in-memory Cucumber scenarios for the fleet kata and the Node.js tests for FizzBuzz.

## Fleet parking

The fleet code is split into the requested folders:

```text
src/App      commands, queries and handlers
src/Domain   Fleet, Vehicle, Location and domain errors
src/Infra    in-memory and SQLite repositories
features     Cucumber scenarios
```

The domain rules live in `Fleet`:

- a vehicle cannot be registered twice in the same fleet;
- the same vehicle can be registered in another fleet;
- a registered vehicle can be parked at a location;
- parking it twice in a row at the same location is rejected.

The handlers do very little on purpose: load the aggregate, call the domain method, save it back.

### CLI

The CLI stores state in a local SQLite database, `.fleet.sqlite` by default.
Set `FLEET_DATABASE_PATH` to use a different file:

```sh
./fleet create <userId> # returns fleetId on standard output
./fleet register-vehicle <fleetId> <vehiclePlateNumber>
./fleet localize-vehicle <fleetId> <vehiclePlateNumber> lat lng [alt]
```

The SQLite repository creates the two tables it needs if they do not exist:

- `fleets`
- `fleet_vehicles`

## FizzBuzz

Code:

```text
src/FizzBuzz/fizzBuzz.js
```

Run it from the command line:

```sh
node fizzbuzz 15
```

The implementation checks each number once, so the complexity is `O(n)`.

## Design notes

I used Cucumber for the fleet kata because the subject was already written in Gherkin. The in-memory repository keeps the main scenarios fast, and the SQLite repository covers persistence without requiring a separate database server.

For the application layer, I used small command/query handlers instead of a larger service class. It keeps the CQRS part explicit without adding a framework.

The CLI uses SQLite by default so the project can be run with only Node.js.

FizzBuzz is intentionally plain. The only split is between `labelFor(number)` and `fizzBuzzUntil(limit)`, which makes the rules easy to test without making the exercise bigger than it needs to be.

## Tradeoffs

The SQLite repository runs a small `create table if not exists` migration itself. For a real service I would move this to a migration tool.

Saving a fleet rewrites its vehicle rows. That is simple and fine for the kata; for heavier write traffic I would persist smaller changes.

The CLI only prints errors and exits with a non-zero code. I did not add a richer command framework because the requested commands are small.

## CI/CD notes

On every push and pull request, install dependencies and run the checks:

```sh
npm ci
npm test
npm run lint
npx prettier --check .
```

For delivery, publish a versioned CLI package or release artifact from `main`
only after CI passes.
