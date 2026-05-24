import express from "express";
import { routes } from "./routes";
import { apiLimiter, compressionMiddleware, corsMiddleware, helmetMiddleware, requestLogger } from "./middleware/security";
import { errorMiddleware } from "./middleware/error";

export const createApp = () => {
  const app = express();
  app.use(helmetMiddleware);
  app.use(corsMiddleware);
  app.use(compressionMiddleware);
  app.use(express.json({ limit: "2mb" }));
  app.use(requestLogger);
  app.use("/api/v1", apiLimiter, routes);
  app.use(errorMiddleware);
  return app;
};

