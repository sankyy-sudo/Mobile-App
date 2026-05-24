import compression from "compression";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "../config/env";
import { logger } from "../utils/logger";

export const helmetMiddleware = helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
});

export const corsMiddleware = cors({
  origin: env.CORS_ORIGINS.split(",").map((origin) => origin.trim()),
  credentials: true
});

export const apiLimiter = rateLimit({
  windowMs: 60_000,
  limit: env.RATE_LIMIT_PER_MINUTE,
  standardHeaders: true,
  legacyHeaders: false
});

export const compressionMiddleware = compression();

export const requestLogger = morgan("combined", {
  stream: { write: (message) => logger.info(message.trim()) }
});
