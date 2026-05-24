import { paymentVerifySchema } from "@movex/shared";
import { prisma } from "../config/prisma";
import { createRazorpayOrder, verifyRazorpaySignature } from "../services/payment.service";
import { ApiError } from "../utils/apiError";
import { asyncHandler } from "../utils/asyncHandler";

export const createPaymentOrder = asyncHandler(async (req, res) => {
  if (!req.user) throw new ApiError(401, "Unauthenticated");
  const ride = await prisma.ride.findUniqueOrThrow({ where: { id: req.body.rideId } });
  const order = await createRazorpayOrder(Number(ride.fare), ride.id);
  const payment = await prisma.payment.create({
    data: { userId: req.user.id, rideId: ride.id, amount: ride.fare, razorpayOrderId: order.id }
  });
  res.status(201).json({ success: true, data: { order, payment } });
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const payload = paymentVerifySchema.parse(req.body);
  const valid = verifyRazorpaySignature(payload.razorpayOrderId, payload.razorpayPaymentId, payload.razorpaySignature);
  if (!valid) throw new ApiError(400, "Invalid payment signature");
  const payment = await prisma.payment.update({
    where: { razorpayOrderId: payload.razorpayOrderId },
    data: { razorpayPaymentId: payload.razorpayPaymentId, status: "CAPTURED" }
  });
  res.json({ success: true, data: payment });
});

