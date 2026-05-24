import type { Coordinates, FareEstimate } from "@movex/shared";

export const estimateRouteAndFare = async (
  pickup: Coordinates,
  destination: Coordinates,
  rideType: "BIKE" | "AUTO" | "CAB" | "PREMIUM"
): Promise<FareEstimate> => {
  const distanceKm = haversineKm(pickup.lat, pickup.lng, destination.lat, destination.lng);
  const durationMin = Math.max(5, Math.round((distanceKm / 28) * 60));
  const surgeMultiplier = getDynamicSurgeMultiplier(new Date(), distanceKm);
  const baseByType = { BIKE: 25, AUTO: 35, CAB: 55, PREMIUM: 95 }[rideType];
  const perKmByType = { BIKE: 9, AUTO: 13, CAB: 18, PREMIUM: 32 }[rideType];
  const totalFare = Math.round((baseByType + distanceKm * perKmByType + durationMin * 1.4) * surgeMultiplier);

  return { distanceKm: Number(distanceKm.toFixed(2)), durationMin, baseFare: baseByType, surgeMultiplier, totalFare };
};

export const rankDrivers = async <T extends { rating: number; currentLat: number | null; currentLng: number | null }>(
  drivers: T[],
  pickup: Coordinates
) =>
  drivers
    .map((driver) => ({
      driver,
      score:
        (driver.rating || 4) * 10 -
        (driver.currentLat && driver.currentLng ? haversineKm(pickup.lat, pickup.lng, driver.currentLat, driver.currentLng) : 99)
    }))
    .sort((a, b) => b.score - a.score)
    .map(({ driver }) => driver);

export const detectRouteDeviation = (planned: Coordinates, actual: Coordinates) =>
  haversineKm(planned.lat, planned.lng, actual.lat, actual.lng) > 1.2;

const getDynamicSurgeMultiplier = (now: Date, distanceKm: number) => {
  const hour = now.getHours();
  const peak = hour >= 8 && hour <= 11 || hour >= 18 && hour <= 21;
  return Number((1 + (peak ? 0.35 : 0) + (distanceKm > 18 ? 0.1 : 0)).toFixed(2));
};

const haversineKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const radius = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

