import { rideBookSchema, rideCancelSchema, rideEstimateSchema, rideStatusSchema } from "@movex/shared";
import type { RideStatus } from "@movex/shared";
import { prisma } from "../config/prisma";
import { redis } from "../config/redis";
import { estimateRouteAndFare, rankDrivers } from "../services/ai.service";
import { notifyUser } from "../services/notification.service";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const estimateRide = asyncHandler(async (req, res) => {
  const payload = rideEstimateSchema.parse(req.body);
  const estimate = await estimateRouteAndFare(payload.pickup, payload.destination, payload.rideType);
  res.json({ success: true, data: estimate });
});

export const bookRide = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const payload = rideBookSchema.parse(req.body);
  const estimate = await estimateRouteAndFare(payload.pickup, payload.destination, payload.rideType);

  const drivers = await prisma.driver.findMany({
    where: { isOnline: true, status: "APPROVED", vehicle: { type: payload.rideType } },
    include: { user: true, vehicle: true },
    take: 25
  });
  const [bestDriver] = await rankDrivers(drivers, payload.pickup);

  const ride = await prisma.ride.create({
    data: {
      riderId: req.user.id,
      driverId: bestDriver?.id,
      status: bestDriver ? "ACCEPTED" : "MATCHING",
      vehicleType: payload.rideType,
      pickupLat: payload.pickup.lat,
      pickupLng: payload.pickup.lng,
      pickupAddress: payload.pickup.address ?? "Pickup",
      destinationLat: payload.destination.lat,
      destinationLng: payload.destination.lng,
      destinationAddress: payload.destination.address ?? "Destination",
      scheduledAt: payload.scheduledAt ? new Date(payload.scheduledAt) : undefined,
      distanceKm: estimate.distanceKm,
      durationMin: estimate.durationMin,
      fare: estimate.totalFare,
      surgeMultiplier: estimate.surgeMultiplier,
      womenOnly: payload.womenOnly
    }
  });

  await redis.setex(`ride:${ride.id}`, 3600, JSON.stringify(ride));
  if (bestDriver) await notifyUser(bestDriver.userId, "New MoveX ride", "A nearby rider is waiting.", { rideId: ride.id });
  res.status(201).json({ success: true, data: ride });
});

export const updateRideStatus = asyncHandler(async (req, res) => {
  const { status } = rideStatusSchema.parse(req.body) as { status: RideStatus };
  const ride = await prisma.ride.update({ where: { id: String(req.params.rideId) }, data: { status } });
  res.json({ success: true, data: ride });
});

export const cancelRide = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const { reason } = rideCancelSchema.parse(req.body);
  const ride = await prisma.ride.findUniqueOrThrow({ where: { id: String(req.params.rideId) } });
  if (ride.riderId !== req.user.id && req.user.role !== "ADMIN") throw new ApiError(403, "You cannot cancel this ride");
  if (["COMPLETED", "CANCELLED"].includes(ride.status)) throw new ApiError(409, "Ride cannot be cancelled");

  const cancelled = await prisma.ride.update({
    where: { id: ride.id },
    data: { status: "CANCELLED", cancellationReason: reason, cancelledAt: new Date() }
  });
  await redis.del(`ride:${ride.id}`);
  res.json({ success: true, data: cancelled });
});

export const rideHistory = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const rides = await prisma.ride.findMany({
    where: req.user.role === "DRIVER" ? { driver: { userId: req.user.id } } : { riderId: req.user.id },
    orderBy: { createdAt: "desc" },
    take: 50
  });
  res.json({ success: true, data: rides });
});
