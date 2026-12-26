import { randomUUID } from "node:crypto";
import Fastify from "fastify";
import { config } from "./config.js";

export function buildApp() {
  const app = Fastify({
    logger: { level: config.LOG_LEVEL },
    genReqId: () => randomUUID(),
  });

  app.get("/health", async () => ({ status: "ok" }));
  app.get("/version", async () => ({ versionId: "MH-001" }));

  return app;
}
