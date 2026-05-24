import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AuthSession } from "@movex/shared";

type State = {
  session: AuthSession | null;
  setSession: (session: AuthSession) => void;
  logout: () => void;
};

export const useAuthStore = create<State>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => set({ session }),
      logout: () => set({ session: null })
    }),
    {
      name: "movex-auth",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);
