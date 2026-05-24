import { otpLoginSchema } from "@movex/shared";
import { verifyFirebaseOtpAndLogin } from "../services/auth.service";
import { asyncHandler } from "../utils/asyncHandler";

export const loginWithFirebaseOtp = asyncHandler(async (req, res) => {
  const payload = otpLoginSchema.parse(req.body);
  const session = await verifyFirebaseOtpAndLogin(payload.firebaseIdToken, payload.role);
  res.status(200).json({ success: true, data: session });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});

