import type { Role } from "@movex/shared";
import { firebaseAdmin } from "../config/firebase";
import { prisma } from "../config/prisma";
import { signTokens } from "./token.service";

export const verifyFirebaseOtpAndLogin = async (firebaseIdToken: string, role: Role) => {
  const decoded = await firebaseAdmin.auth().verifyIdToken(firebaseIdToken);
  const phone = decoded.phone_number;
  if (!phone) throw new Error("Firebase token does not contain a phone number");

  const user = await prisma.user.upsert({
    where: { firebaseUid: decoded.uid },
    update: { phone, role },
    create: {
      firebaseUid: decoded.uid,
      phone,
      role,
      wallet: { create: {} },
      ...(role === "DRIVER" ? { driver: { create: { wallet: { create: {} } } } } : {})
    }
  });

  return {
    ...signTokens({ id: user.id, phone: user.phone, role: user.role }),
    user: { id: user.id, phone: user.phone, name: user.name, role: user.role }
  };
};
