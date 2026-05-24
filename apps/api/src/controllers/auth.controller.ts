import { otpLoginSchema, refreshTokenSchema } from "@movex/shared";
import { verifyFirebaseOtpAndLogin } from "../services/auth.service";
import { signTokens, verifyRefreshToken } from "../services/token.service";
import { asyncHandler } from "../utils/asyncHandler";

export const loginWithFirebaseOtp = asyncHandler(async (req, res) => {
  const payload = otpLoginSchema.parse(req.body);
  const session = await verifyFirebaseOtpAndLogin(payload.firebaseIdToken, payload.role);
  res.status(200).json({ success: true, data: session });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});

export const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = refreshTokenSchema.parse(req.body);
  const payload = verifyRefreshToken(refreshToken);
  const tokens = signTokens({ id: payload.id, phone: payload.phone, role: payload.role });
  res.json({ success: true, data: tokens });
});
