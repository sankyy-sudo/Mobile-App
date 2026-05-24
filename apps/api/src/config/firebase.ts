import admin from "firebase-admin";
import { env } from "./env";

export const firebaseAdmin = admin.apps.length
  ? admin.app()
  : admin.initializeApp({
      credential:
        env.FIREBASE_PROJECT_ID && env.FIREBASE_CLIENT_EMAIL && env.FIREBASE_PRIVATE_KEY
          ? admin.credential.cert({
              projectId: env.FIREBASE_PROJECT_ID,
              clientEmail: env.FIREBASE_CLIENT_EMAIL,
              privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
            })
          : admin.credential.applicationDefault()
    });

