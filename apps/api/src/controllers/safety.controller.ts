import { prisma } from "../config/prisma";
import { notifyUser } from "../services/notification.service";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const raiseSos = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const alert = await prisma.sOSAlert.create({
    data: {
      userId: req.user.id,
      rideId: req.body.rideId,
      lat: Number(req.body.lat),
      lng: Number(req.body.lng),
      notes: req.body.notes
    }
  });
  const admins = await prisma.user.findMany({ where: { role: "ADMIN", isActive: true } });
  await Promise.all(
    admins.map((admin: { id: string }) =>
      notifyUser(admin.id, "MoveX SOS alert", "Emergency assistance requested.", { alertId: alert.id })
    )
  );
  res.status(201).json({ success: true, data: alert });
});
