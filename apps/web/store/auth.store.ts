import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthSession } from "@movex/shared";

type AuthState = {
  session: AuthSession | null;
  setSession: (session: AuthSession) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => {
        localStorage.setItem("movex.accessToken", session.accessToken);
        localStorage.setItem("movex.refreshToken", session.refreshToken);
        set({ session });
      },
      logout: () => {
        localStorage.removeItem("movex.accessToken");
        localStorage.removeItem("movex.refreshToken");
        set({ session: null });
      }
    }),
    { name: "movex-auth" }
  )
);
