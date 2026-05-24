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
  origin: [env.WEB_URL, "http://localhost:19006", "exp://localhost:8081"],
  credentials: true
});

export const apiLimiter = rateLimit({
  windowMs: 60_000,
  limit: 180,
  standardHeaders: true,
  legacyHeaders: false
});

export const compressionMiddleware = compression();

export const requestLogger = morgan("combined", {
  stream: { write: (message) => logger.info(message.trim()) }
});

