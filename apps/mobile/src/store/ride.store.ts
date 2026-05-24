import { create } from "zustand";
import type { FareEstimate } from "@movex/shared";

type State = {
  estimate: FareEstimate | null;
  activeRideId: string | null;
  setEstimate: (estimate: FareEstimate | null) => void;
  setActiveRideId: (rideId: string | null) => void;
};

export const useRideStore = create<State>((set) => ({
  estimate: null,
  activeRideId: null,
  setEstimate: (estimate) => set({ estimate }),
  setActiveRideId: (activeRideId) => set({ activeRideId })
}));

