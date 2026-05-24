import { prisma } from "../config/prisma";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

const plans = {
  PREMIUM: { discountPct: 15, days: 30 },
  STUDENT: { discountPct: 22, days: 30 },
  OFFICE_COMMUTE: { discountPct: 18, days: 90 }
};

export const listPlans = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: plans });
});

export const subscribe = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const plan = String(req.body.plan ?? "PREMIUM") as keyof typeof plans;
  const selected = plans[plan];
  if (!selected) throw new ApiError(400, "Invalid subscription plan");
  const endsAt = new Date(Date.now() + selected.days * 24 * 60 * 60 * 1000);
  const subscription = await prisma.subscription.create({
    data: { userId: req.user.id, plan, discountPct: selected.discountPct, endsAt }
  });
  res.status(201).json({ success: true, data: subscription });
});

