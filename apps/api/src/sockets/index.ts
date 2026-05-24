import type { Server as HttpServer } from "http";
import jwt from "jsonwebtoken";
import { Server } from "socket.io";
import { socketEvents } from "@movex/shared";
import { env } from "../config/env";
import { prisma } from "../config/prisma";
import { redis } from "../config/redis";
import { logger } from "../utils/logger";

type LocationPayload = { rideId?: string; lat: number; lng: number; heading?: number; speed?: number };

const isLocationPayload = (payload: unknown): payload is LocationPayload => {
  const value = payload as LocationPayload;
  return (
    typeof value?.lat === "number" &&
    typeof value?.lng === "number" &&
    value.lat >= -90 &&
    value.lat <= 90 &&
    value.lng >= -180 &&
    value.lng <= 180
  );
};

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
    let lastLocationAt = 0;
    socket.join(`user:${user.id}`);
    logger.info("socket connected", { socketId: socket.id, userId: user.id, role: user.role });

    socket.on(socketEvents.joinDriver, (driverId: string) => {
      if (user.role === "DRIVER" || user.role === "ADMIN") socket.join(`driver:${driverId}`);
    });
    socket.on(socketEvents.joinUser, (userId: string) => {
      if (user.id === userId || user.role === "ADMIN") socket.join(`user:${userId}`);
    });

    socket.on(socketEvents.locationUpdate, async (payload: unknown, ack?: (response: { ok: boolean; error?: string }) => void) => {
      try {
        if (!isLocationPayload(payload)) throw new Error("Invalid location payload");
        const now = Date.now();
        if (now - lastLocationAt < 2500) return ack?.({ ok: true });
        lastLocationAt = now;

        if (payload.rideId) {
          const ride = await prisma.ride.findUnique({ where: { id: payload.rideId }, select: { id: true, riderId: true, driver: { select: { userId: true } } } });
          if (!ride || (user.role !== "ADMIN" && ride.riderId !== user.id && ride.driver?.userId !== user.id)) throw new Error("Ride room forbidden");
          await prisma.rideTracking.create({
            data: { rideId: payload.rideId, lat: payload.lat, lng: payload.lng, heading: payload.heading, speed: payload.speed, event: "LOCATION" }
          });
          io.to(`ride:${payload.rideId}`).emit(socketEvents.locationUpdate, payload);
        }
        await redis.setex(`live:user:${user.id}`, 120, JSON.stringify(payload));
        ack?.({ ok: true });
      } catch (error) {
        logger.warn("socket location rejected", { socketId: socket.id, userId: user.id, error });
        ack?.({ ok: false, error: "LOCATION_REJECTED" });
      }
    });

    socket.on("ride:join", async (rideId: string, ack?: (response: { ok: boolean }) => void) => {
      const ride = await prisma.ride.findUnique({ where: { id: rideId }, select: { riderId: true, driver: { select: { userId: true } } } });
      const allowed = ride && (user.role === "ADMIN" || ride.riderId === user.id || ride.driver?.userId === user.id);
      if (allowed) socket.join(`ride:${rideId}`);
      ack?.({ ok: Boolean(allowed) });
    });
    socket.on(socketEvents.rideStatus, (payload) => {
      if (payload?.rideId) io.to(`ride:${payload.rideId}`).emit(socketEvents.rideStatus, payload);
    });
    socket.on("disconnect", (reason) => logger.info("socket disconnected", { socketId: socket.id, userId: user.id, reason }));
  });

  return io;
};
