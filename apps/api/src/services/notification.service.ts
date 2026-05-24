import { firebaseAdmin } from "../config/firebase";
import { prisma } from "../config/prisma";
import { logger } from "../utils/logger";

export const notifyUser = async (userId: string, title: string, body: string, data: Record<string, string> = {}) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  await prisma.notification.create({ data: { userId, title, body, type: data.type ?? "SYSTEM", data } });

  if (!user?.fcmToken) return;
  try {
    await firebaseAdmin.messaging().send({ token: user.fcmToken, notification: { title, body }, data });
  } catch (error) {
    logger.warn("FCM send failed", { userId, error });
  }
};

