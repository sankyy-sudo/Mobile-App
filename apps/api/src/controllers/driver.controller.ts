import { driverLocationSchema } from "@movex/shared";
import { prisma } from "../config/prisma";
import { redis } from "../config/redis";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const setAvailability = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const driver = await prisma.driver.update({
    where: { userId: req.user.id },
    data: { isOnline: Boolean(req.body.isOnline), lastSeenAt: new Date() }
  });
  res.json({ success: true, data: driver });
});

export const updateLocation = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const location = driverLocationSchema.parse(req.body);
  const driver = await prisma.driver.update({
    where: { userId: req.user.id },
    data: { currentLat: location.lat, currentLng: location.lng, lastSeenAt: new Date() }
  });
  await redis.geoadd("drivers:geo", location.lng, location.lat, driver.id);
  res.json({ success: true, data: driver });
});

export const earnings = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const driver = await prisma.driver.findUnique({ where: { userId: req.user.id }, include: { wallet: true } });
  const rides = await prisma.ride.count({ where: { driverId: driver?.id, status: "COMPLETED" } });
  res.json({ success: true, data: { totalRides: rides, wallet: driver?.wallet } });
});

