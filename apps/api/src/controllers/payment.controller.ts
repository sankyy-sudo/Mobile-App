import { paymentOrderSchema, paymentVerifySchema } from "@movex/shared";
import { prisma } from "../config/prisma";
import { createRazorpayOrder, verifyRazorpaySignature } from "../services/payment.service";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const createPaymentOrder = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const payload = paymentOrderSchema.parse(req.body);
  const ride = await prisma.ride.findUniqueOrThrow({ where: { id: payload.rideId } });
  if (ride.riderId !== req.user.id && req.user.role !== "ADMIN") throw new ApiError(403, "Cannot pay for this ride");
  if (ride.status === "CANCELLED") throw new ApiError(409, "Cannot pay for a cancelled ride");

  const existing = await prisma.payment.findFirst({
    where: { rideId: ride.id, userId: req.user.id, status: "PENDING" },
    orderBy: { createdAt: "desc" }
  });
  if (existing?.razorpayOrderId) {
    return res.status(200).json({ success: true, data: { payment: existing, reused: true } });
  }

  const order = await createRazorpayOrder(Number(ride.fare), ride.id);
  const payment = await prisma.payment.create({
    data: {
      userId: req.user.id,
      rideId: ride.id,
      amount: ride.fare,
      razorpayOrderId: order.id,
      metadata: { idempotencyKey: payload.idempotencyKey }
    }
  });
  res.status(201).json({ success: true, data: { order, payment } });
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const payload = paymentVerifySchema.parse(req.body);
  const valid = verifyRazorpaySignature(payload.razorpayOrderId, payload.razorpayPaymentId, payload.razorpaySignature);
  if (!valid) throw new ApiError(400, "Invalid payment signature");
  const payment = await prisma.payment.findUnique({ where: { razorpayOrderId: payload.razorpayOrderId } });
  if (!payment) throw new ApiError(404, "Payment order not found");
  if (payment.status === "CAPTURED") return res.json({ success: true, data: payment, idempotent: true });

  const updated = await prisma.payment.update({
    where: { id: payment.id },
    data: { razorpayPaymentId: payload.razorpayPaymentId, status: "CAPTURED" }
  });
  res.json({ success: true, data: updated });
});
