import { z } from "zod";

export const phoneSchema = z.string().regex(/^\+[1-9]\d{7,14}$/, "Phone must use E.164 format");

export const coordinatesSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  address: z.string().min(2).optional(),
  placeId: z.string().optional()
});

export const otpLoginSchema = z.object({
  firebaseIdToken: z.string().min(20),
  role: z.enum(["USER", "DRIVER", "ADMIN"]).default("USER")
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(20)
});

export const rideEstimateSchema = z.object({
  pickup: coordinatesSchema,
  destination: coordinatesSchema,
  rideType: z.enum(["BIKE", "AUTO", "CAB", "PREMIUM"]).default("CAB"),
  scheduledAt: z.string().datetime().optional()
});

export const rideBookSchema = rideEstimateSchema.extend({
  paymentMode: z.enum(["CASH", "RAZORPAY", "WALLET"]).default("RAZORPAY"),
  womenOnly: z.boolean().default(false)
});

export const rideStatusSchema = z.object({
  status: z.enum(["ACCEPTED", "DRIVER_ARRIVED", "IN_PROGRESS", "COMPLETED", "CANCELLED"])
});

export const rideCancelSchema = z.object({
  reason: z.string().min(3).max(240)
});

export const paymentOrderSchema = z.object({
  rideId: z.string().min(8),
  idempotencyKey: z.string().min(8).max(120).optional()
});

export const paymentVerifySchema = z.object({
  razorpayOrderId: z.string(),
  razorpayPaymentId: z.string(),
  razorpaySignature: z.string()
});

export const driverLocationSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  heading: z.number().min(0).max(360).optional(),
  speed: z.number().min(0).optional()
});
