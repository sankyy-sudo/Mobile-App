import type { Server as HttpServer } from "http";
import jwt from "jsonwebtoken";
import { Server } from "socket.io";
import { socketEvents } from "@movex/shared";
import { env } from "../config/env";
import { prisma } from "../config/prisma";
import { redis } from "../config/redis";
import { logger } from "../utils/logger";

export const createSocketServer = (httpServer: HttpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: [env.WEB_URL, "http://localhost:19006"], credentials: true }
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      socket.data.user = jwt.verify(token, env.JWT_SECRET);
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    const user = socket.data.user as { id: string; role: string };
    socket.join(`user:${user.id}`);

    socket.on(socketEvents.joinDriver, (driverId: string) => socket.join(`driver:${driverId}`));
    socket.on(socketEvents.joinUser, (userId: string) => socket.join(`user:${userId}`));

    socket.on(socketEvents.locationUpdate, async (payload: { rideId?: string; lat: number; lng: number; heading?: number; speed?: number }) => {
      if (payload.rideId) {
        await prisma.rideTracking.create({
          data: { rideId: payload.rideId, lat: payload.lat, lng: payload.lng, heading: payload.heading, speed: payload.speed, event: "LOCATION" }
        });
        io.to(`ride:${payload.rideId}`).emit(socketEvents.locationUpdate, payload);
      }
      await redis.setex(`live:user:${user.id}`, 120, JSON.stringify(payload));
    });

    socket.on("ride:join", (rideId: string) => socket.join(`ride:${rideId}`));
    socket.on(socketEvents.rideStatus, (payload) => io.to(`ride:${payload.rideId}`).emit(socketEvents.rideStatus, payload));
    socket.on("disconnect", () => logger.debug("socket disconnected", { socketId: socket.id }));
  });

  return io;
};

