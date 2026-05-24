import { prisma } from "../config/prisma";
import { asyncHandler } from "../utils/asyncHandler";

export const dashboard = asyncHandler(async (_req, res) => {
  const [users, drivers, rides, revenue, activeRides, sosAlerts] = await Promise.all([
    prisma.user.count({ where: { role: "USER" } }),
    prisma.driver.count(),
    prisma.ride.count(),
    prisma.payment.aggregate({ where: { status: "CAPTURED" }, _sum: { amount: true } }),
    prisma.ride.findMany({ where: { status: { in: ["ACCEPTED", "DRIVER_ARRIVED", "IN_PROGRESS"] } }, take: 25 }),
    prisma.sOSAlert.findMany({ where: { status: "OPEN" }, orderBy: { createdAt: "desc" }, take: 20 })
  ]);

  res.json({
    success: true,
    data: {
      totals: { users, drivers, rides, revenue: revenue._sum.amount ?? 0 },
      activeRides,
      sosAlerts,
      aiInsights: [
        "Evening peak demand is trending 22% above baseline.",
        "Driver supply is thin near airport corridor.",
        "Cancellation risk rises when ETA exceeds 9 minutes."
      ]
    }
  });
});

export const verifyDriver = asyncHandler(async (req, res) => {
  const driver = await prisma.driver.update({
    where: { id: String(req.params.driverId) },
    data: { status: req.body.status, documents: { updateMany: { where: {}, data: { status: req.body.status } } } }
  });
  res.json({ success: true, data: driver });
});
