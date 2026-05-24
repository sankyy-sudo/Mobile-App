import crypto from "crypto";
import Razorpay from "razorpay";
import { env } from "../config/env";
import { ApiError } from "../utils/apiError";

export const razorpay =
  env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET
    ? new Razorpay({ key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET })
    : null;

export const createRazorpayOrder = async (amountInRupees: number, receipt: string) => {
  if (!razorpay) throw new ApiError(503, "Razorpay is not configured");
  return razorpay.orders.create({
    amount: Math.round(amountInRupees * 100),
    currency: "INR",
    receipt,
    payment_capture: true
  });
};

export const verifyRazorpaySignature = (orderId: string, paymentId: string, signature: string) => {
  if (!env.RAZORPAY_KEY_SECRET) throw new ApiError(503, "Razorpay is not configured");
  const expected = crypto
    .createHmac("sha256", env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
};

