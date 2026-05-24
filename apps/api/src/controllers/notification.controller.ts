import { prisma } from "../config/prisma";
import { notifyUser } from "../services/notification.service";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const inbox = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const notifications = await prisma.notification.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
    take: 50
  });
  res.json({ success: true, data: notifications });
});

export const markRead = asyncHandler(async (req, res) => {
  const notification = await prisma.notification.update({
    where: { id: String(req.params.notificationId) },
    data: { readAt: new Date() }
  });
  res.json({ success: true, data: notification });
});

export const sendAdminNotification = asyncHandler(async (req, res) => {
  const { userId, title, body, data } = req.body;
  await notifyUser(userId, title, body, data);
  res.status(202).json({ success: true });
});
