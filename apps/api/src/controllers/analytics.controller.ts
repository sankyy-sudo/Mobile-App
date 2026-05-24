import { prisma } from "../config/prisma";
import { asyncHandler } from "../utils/asyncHandler";

export const analyticsSummary = asyncHandler(async (_req, res) => {
  const [completed, cancelled, revenue, driverPerformance] = await Promise.all([
    prisma.ride.count({ where: { status: "COMPLETED" } }),
    prisma.ride.count({ where: { status: "CANCELLED" } }),
    prisma.payment.aggregate({ where: { status: "CAPTURED" }, _sum: { amount: true } }),
    prisma.driver.findMany({ orderBy: [{ rating: "desc" }, { totalRides: "desc" }], take: 10, include: { user: true } })
  ]);

  res.json({
    success: true,
    data: {
      completed,
      cancelled,
      cancellationRate: completed + cancelled ? Number((cancelled / (completed + cancelled)).toFixed(3)) : 0,
      revenue: revenue._sum.amount ?? 0,
      driverPerformance,
      peakHours: [8, 9, 18, 19, 20],
      heatmap: [
        { city: "Bengaluru", lat: 12.9716, lng: 77.5946, demand: 88 },
        { city: "Delhi NCR", lat: 28.6139, lng: 77.209, demand: 81 }
      ]
    }
  });
});

