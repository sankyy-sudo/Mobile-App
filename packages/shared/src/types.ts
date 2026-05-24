import type { MOVEX_ROLES, RIDE_STATUSES } from "./constants";

export type Role = (typeof MOVEX_ROLES)[number];
export type RideStatus = (typeof RIDE_STATUSES)[number];

export type Coordinates = {
  lat: number;
  lng: number;
  address?: string;
  placeId?: string;
};

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    name: string | null;
    phone: string;
    role: Role;
  };
};

export type FareEstimate = {
  distanceKm: number;
  durationMin: number;
  baseFare: number;
  surgeMultiplier: number;
  totalFare: number;
};

