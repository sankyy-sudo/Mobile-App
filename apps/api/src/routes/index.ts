import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth";
import { upload } from "../middleware/upload";
import { dashboard, verifyDriver } from "../controllers/admin.controller";
import { analyticsSummary } from "../controllers/analytics.controller";
import { loginWithFirebaseOtp, me, refresh } from "../controllers/auth.controller";
import { earnings, setAvailability, updateLocation } from "../controllers/driver.controller";
import { inbox, markRead, sendAdminNotification } from "../controllers/notification.controller";
import { createPaymentOrder, verifyPayment } from "../controllers/payment.controller";
import { bookRide, cancelRide, estimateRide, rideHistory, updateRideStatus } from "../controllers/ride.controller";
import { raiseSos } from "../controllers/safety.controller";
import { listPlans, subscribe } from "../controllers/subscription.controller";
import { uploadDriverDocument, uploadProfileImage } from "../controllers/upload.controller";
import { addWalletCredit, wallet } from "../controllers/wallet.controller";

export const routes = Router();

routes.get("/health", (_req, res) => res.json({ success: true, service: "MoveX API" }));
routes.post("/auth/firebase-otp", loginWithFirebaseOtp);
routes.post("/auth/refresh", refresh);
routes.get("/auth/me", authenticate, me);

routes.post("/rides/estimate", authenticate, estimateRide);
routes.post("/rides", authenticate, authorize("USER", "ADMIN"), bookRide);
routes.get("/rides/history", authenticate, rideHistory);
routes.patch("/rides/:rideId/status", authenticate, authorize("DRIVER", "ADMIN"), updateRideStatus);
routes.post("/rides/:rideId/cancel", authenticate, cancelRide);

routes.patch("/drivers/availability", authenticate, authorize("DRIVER"), setAvailability);
routes.post("/drivers/location", authenticate, authorize("DRIVER"), updateLocation);
routes.get("/drivers/earnings", authenticate, authorize("DRIVER"), earnings);

routes.post("/payments/orders", authenticate, createPaymentOrder);
routes.post("/payments/verify", authenticate, verifyPayment);

routes.get("/wallet", authenticate, wallet);
routes.post("/wallet/credit", authenticate, addWalletCredit);
routes.post("/safety/sos", authenticate, raiseSos);
routes.get("/subscriptions/plans", authenticate, listPlans);
routes.post("/subscriptions", authenticate, subscribe);
routes.get("/notifications", authenticate, inbox);
routes.patch("/notifications/:notificationId/read", authenticate, markRead);
routes.post("/uploads/profile", authenticate, upload.single("file"), uploadProfileImage);
routes.post("/uploads/driver-document", authenticate, authorize("DRIVER"), upload.single("file"), uploadDriverDocument);

routes.get("/admin/dashboard", authenticate, authorize("ADMIN"), dashboard);
routes.patch("/admin/drivers/:driverId/verify", authenticate, authorize("ADMIN"), verifyDriver);
routes.post("/admin/notifications", authenticate, authorize("ADMIN"), sendAdminNotification);
routes.get("/admin/analytics", authenticate, authorize("ADMIN"), analyticsSummary);
