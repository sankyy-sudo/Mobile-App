import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import type { Role } from "@movex/shared";
import { env } from "../config/env";

export type TokenPayload = { id: string; phone: string; role: Role };

export const signTokens = (payload: TokenPayload) => ({
  accessToken: jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"] }),
  refreshToken: jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"] })
});

export const verifyRefreshToken = (refreshToken: string) =>
  jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as TokenPayload;
