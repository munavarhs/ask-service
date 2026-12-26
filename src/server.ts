import { randomUUID } from "node:crypto";
import Fastify from "fastify";
import { loadConfig, type Config } from "./config.js";

export function buildApp(config: Config) {
  const app = Fastify({
    logger: { level: config.LOG_LEVEL },
    genReqId: () => randomUUID(),
  });

  app.get("/health", async () => ({ status: "ok" }));
  app.get("/version", async () => ({ versionId: "MH-001" }));
  app.get("/version2", async () => loadConfig({}));

  return app;
}
