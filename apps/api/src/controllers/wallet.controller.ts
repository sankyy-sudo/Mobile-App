import { prisma } from "../config/prisma";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const wallet = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const wallet = await prisma.wallet.findFirst({
    where: { OR: [{ userId: req.user.id }, { driver: { userId: req.user.id } }] },
    include: { transactions: { orderBy: { createdAt: "desc" }, take: 50 } }
  });
  res.json({ success: true, data: wallet });
});

export const addWalletCredit = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const amount = Number(req.body.amount);
  const wallet = await prisma.wallet.update({
    where: { userId: req.user.id },
    data: {
      balance: { increment: amount },
      transactions: { create: { type: "CREDIT", amount, description: "Wallet top-up" } }
    },
    include: { transactions: true }
  });
  res.json({ success: true, data: wallet });
});

