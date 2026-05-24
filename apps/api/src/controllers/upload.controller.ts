import { prisma } from "../config/prisma";
import { uploadBufferToCloudinary } from "../services/storage.service";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const uploadProfileImage = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  if (!req.file) throw new ApiError(400, "File is required");
  const url = await uploadBufferToCloudinary(req.file.buffer, "movex/profiles");
  const user = await prisma.user.update({ where: { id: req.user.id }, data: { avatarUrl: url } });
  res.json({ success: true, data: { url, user } });
});

export const uploadDriverDocument = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  if (!req.file) throw new ApiError(400, "File is required");
  const driver = await prisma.driver.findUniqueOrThrow({ where: { userId: req.user.id } });
  const url = await uploadBufferToCloudinary(req.file.buffer, "movex/driver-documents");
  const document = await prisma.driverDocument.create({
    data: { driverId: driver.id, type: String(req.body.type ?? "DOCUMENT"), url }
  });
  res.status(201).json({ success: true, data: document });
});

