import { config } from "./config.js";
import { buildApp } from "./server.js";

const app = buildApp();
const localhost = "0.0.0.0";
try {
  await app.listen({ port: config.PORT, host: localhost });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
