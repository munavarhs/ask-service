import { loadConfig } from "./config.js";
import { buildApp } from "./server.js";

const host = "0.0.0.0"; // all network interfaces

try {
  const config = loadConfig(process.env);
  const app = buildApp(config);
  await app.listen({ port: config.PORT, host });
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
