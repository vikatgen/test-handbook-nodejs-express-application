# Workshop Booking API

TypeScript/ESM Express API for learning backend testing with Vitest, Supertest and PostgreSQL. Students write tests against an implemented API; there is no frontend or authentication.

## Setup

Use Node.js 20.19+, 22.12+, or a supported newer even-numbered release, npm and Docker Compose. Node 24 is suitable. Copy the environment examples on first setup; they contain credentials for the local Docker container. Your `.env` and `.env.test` stay outside Git.

```bash
cp .env.example .env
cp .env.test.example .env.test
npm install
docker compose up -d
npm run db:wait
npx prisma migrate dev
npm run migrate:test
npm run dev
```

`npm run setup` runs the Docker/readiness/migration steps together after installation. `docker compose up -d` returns before a fresh database is ready; the explicit readiness check avoids a first-run migration race. The container provides `app_dev` and `app_test` on port 5432. `init-db.sh` creates `app_test` when the Docker volume is first initialized.

The server runs at http://localhost:3000; interactive Swagger documentation is at http://localhost:3000/docs/.

For compiled execution:

```bash
npm run typecheck
npm run build
npm start
```

## Testing

```bash
npm test                         # student scaffold: 2 passing examples + 46 intentionally failing exercises
npm run test:unit                # service tests; no database required
npm test -- tests/integration    # HTTP tests; require app_test for beforeEach cleanup
npm run test:coverage            # coverage of implemented student tests
npm run test:solutions           # local teacher tests, if solutions/ is available
```

`npm test` finishes after one run. Use `npm test -- --watch` while developing tests. The initial run deliberately fails: 46 `it()` exercises call `expect.fail("Test on kirjutamata: ...")`, while two completed examples pass. Replace each failure marker with Arrange–Act–Assert code and meaningful assertions. Do not make an exercise pass by simply deleting the marker or changing the expected business rule. Follow [TASKS.md](TASKS.md).

Work on one exercise at a time, for example `npm test -- tests/unit/userService.test.ts -t "loob kasutaja edukalt"`. A nonzero exit code is expected until all selected exercises are implemented.

The teacher's completed tests live only in the gitignored `solutions/` directory. They are deliberately absent from student clones and excluded from `npm test`. Running `test:solutions` without that local directory reports no test files; it is not part of student setup.

Test setup loads `.env.test` before the application, overriding any inherited development connection. `resetDb()` refuses to erase anything except `app_test` with `NODE_ENV=test`. Tests sharing that database run with `fileParallelism: false`; do not run separate integration-test processes against it at the same time. Parallel requests inside a concurrency test are intentional. `tests/helpers/testApp.ts` wraps the application in a shared per-file HTTP server bound explicitly to `127.0.0.1`; Vitest hooks start and close it. This avoids dual-stack ephemeral-port collisions with other local services.

## Structure

```text
src/modules/{users,workshops,bookings}/
  domain/          Plain entity types
  application/     Services and repository/transaction interfaces (ports)
  infrastructure/  Prisma implementations of the ports
  interface/       Express controllers and route factories
src/shared/        Application errors, validation, HTTP adapters and Prisma client
src/composition/   Concrete dependency wiring
src/app.ts         HTTP assembly; named app export, no listening socket
src/server.ts      Environment loading and HTTP listener
```

Services depend on typed ports and can be tested with `vi.fn()` mocks. Consumers declare minimal lookup/count ports for cross-module data; concrete adapters are connected in the composition root. Prisma types stay in infrastructure and composition. Application errors contain a code and category; only the HTTP error handler maps categories to status codes.

Relative imports in TypeScript use `.js` suffixes so the `tsc` output runs directly in Node. Vitest resolves those imports to the TypeScript source during tests.

Booking creation locks the workshop row with `SELECT ... FOR UPDATE` in a Prisma transaction. Duplicate lookup, count and insert all use the transaction's repository. The explicit `ReadCommitted` isolation ensures the count sees the previous lock holder's committed booking. User/workshop existence is checked first; the API offers no update/delete endpoints. Adding those operations would require revisiting that assumption.

## API

| Method | Path | Result |
|---|---|---|
| GET | `/health` | `{ "status": "ok" }` |
| POST / GET | `/users` | Create a user / list users |
| GET | `/users/:id` | Read a user |
| POST / GET | `/workshops` | Create a workshop / list workshops with `availableSpots` |
| GET | `/workshops/:id` | Read a workshop with `availableSpots` |
| POST / GET | `/bookings` | Create a booking / list bookings |
| GET | `/bookings/:id` | Read a booking |

`GET /bookings` accepts optional `userId` and `workshopId` filters, combined with AND. Empty lists return `[]`. IDs and capacity must fit a positive signed 32-bit integer; JSON body IDs must be numbers. Names/titles must be non-blank strings. Emails are trimmed and normalized to lowercase.

All errors use `{ "error": { "code": "...", "message": "..." } }`. Assert `error.code`, not the message. Validation returns 400, missing resources 404, duplicate email/booking or a full workshop 409. A duplicate booking returns `ALREADY_BOOKED` even when the workshop is full. Unexpected errors return a generic 500; internal details are logged only on the server. See [OpenAPI](docs/openapi.yaml) for schemas and error codes.

## Course material correspondence

The external `swe-study-material/docs/testing/` materials were checked against this scaffold. Explicit Vitest imports, `vi.fn()`, Arrange–Act–Assert, `beforeEach(resetDb)` and Supertest match those lessons.

The older `workshop.md` examples need these adjustments when used here:

- Use `.test.ts` files; source services now live under `src/modules/<module>/application/`.
- The source exports `app` by name. For these tests, use `import { testApp as app } from "../helpers/testApp.js"` to get the explicitly bound HTTP test server. The `.js` suffix stays in TypeScript imports.
- `BookingService` takes booking, workshop lookup, user lookup and transaction ports. Start from the complete typed fixture in `tests/unit/bookingService.test.ts`.
- `WorkshopService` also needs a booking-count port.
- GET endpoints already exist; the exercise is to test them.
- Duplicate email returns 409, and tests assert the nested `error.code`.
- Use the Node requirement and serial test-file configuration above instead of the older Node 18 example.

The external course repository has not been modified.
