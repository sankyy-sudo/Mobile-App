import dotenv from "dotenv";
import path from "node:path";
import { z } from "zod";

dotenv.config({ path: path.resolve(__dirname, "../../../../.env") });
dotenv.config({ path: process.env.NODE_ENV === "test" ? ".env.test" : ".env", override: true });

const isProduction = process.env.NODE_ENV === "production";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1).default("postgresql://movex:movex@localhost:5432/movex"),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  JWT_SECRET: z.string().min(24).default("development-jwt-secret-change-before-production"),
  JWT_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_SECRET: z.string().min(24).default("development-refresh-secret-change-before-production"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("30d"),
  WEB_URL: z.string().url().default("http://localhost:3000"),
  CORS_ORIGINS: z.string().default("http://localhost:3000,http://localhost:19006,exp://localhost:8081"),
  RATE_LIMIT_PER_MINUTE: z.coerce.number().default(180),
  GOOGLE_MAPS_API_KEY: z.string().optional(),
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  FIREBASE_PROJECT_ID: z.string().optional(),
  FIREBASE_CLIENT_EMAIL: z.string().optional(),
  FIREBASE_PRIVATE_KEY: z.string().optional()
});

export const env = envSchema.superRefine((value, ctx) => {
  if (!isProduction) return;

  if (value.DATABASE_URL.includes("movex:movex@localhost")) {
    ctx.addIssue({ code: "custom", path: ["DATABASE_URL"], message: "DATABASE_URL must be configured for production" });
  }

  if (value.JWT_SECRET.includes("development-")) {
    ctx.addIssue({ code: "custom", path: ["JWT_SECRET"], message: "JWT_SECRET must be configured for production" });
  }

  if (value.JWT_REFRESH_SECRET.includes("development-")) {
    ctx.addIssue({
      code: "custom",
      path: ["JWT_REFRESH_SECRET"],
      message: "JWT_REFRESH_SECRET must be configured for production"
    });
  }
}).parse(process.env);
