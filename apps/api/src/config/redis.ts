import Redis from "ioredis";
import { env } from "./env";
import { logger } from "../utils/logger";

export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: 2,
  enableReadyCheck: true,
  lazyConnect: true
});

redis.on("connect", () => logger.info("Redis connected"));
redis.on("error", (error) => logger.warn("Redis connection issue", { message: error.message }));
