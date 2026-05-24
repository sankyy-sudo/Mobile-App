import http from "http";
import { createApp } from "./app";
import { env } from "./config/env";
import { prisma } from "./config/prisma";
import { redis } from "./config/redis";
import { createSocketServer } from "./sockets";
import { logger } from "./utils/logger";

const app = createApp();
const server = http.createServer(app);
createSocketServer(server);

server.listen(env.PORT, () => logger.info(`MoveX API listening on ${env.PORT}`));

const shutdown = async () => {
  logger.info("Shutting down MoveX API");
  await prisma.$disconnect();
  redis.disconnect();
  server.close(() => process.exit(0));
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

