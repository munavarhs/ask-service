# Progress

## 2026-12-25

**Set up**

- `src/config.ts`: Zod schema for `PORT` (default 3000) and `LOG_LEVEL` (default `info`). Invalid values print an error and exit with code 1.
- `src/server.ts`: `buildApp()` creates Fastify with the configured log level, a UUID per request, and `GET /health`.
- `src/index.ts`: loads the config and listens on `0.0.0.0`.
- `test/health.test.ts`: checks `/health` with `app.inject()`, so no port is opened.

**Gotchas**

- `z.coerce.number()` turns an empty `PORT=` into 0, which would listen on a random port. The schema requires 1 to 65535 to catch this.
- With `NodeNext` modules, relative imports need a `.js` extension even though the files are `.ts`.
