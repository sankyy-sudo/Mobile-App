import * as Location from "expo-location";
import * as TaskManager from "expo-task-manager";
import { api } from "../lib/api";

export const DRIVER_LOCATION_TASK = "MOVEX_DRIVER_LOCATION_TASK";

TaskManager.defineTask(DRIVER_LOCATION_TASK, async ({ data, error }) => {
  if (error) return;
  const locations = (data as { locations: Location.LocationObject[] }).locations;
  const latest = locations?.[0];
  if (!latest) return;
  await api.post("/drivers/location", {
    lat: latest.coords.latitude,
    lng: latest.coords.longitude,
    heading: latest.coords.heading ?? undefined,
    speed: latest.coords.speed ?? undefined
  });
});

export const startDriverBackgroundLocation = async () => {
  const foreground = await Location.requestForegroundPermissionsAsync();
  if (foreground.status !== "granted") return false;
  const background = await Location.requestBackgroundPermissionsAsync();
  if (background.status !== "granted") return false;
  await Location.startLocationUpdatesAsync(DRIVER_LOCATION_TASK, {
    accuracy: Location.Accuracy.High,
    distanceInterval: 25,
    timeInterval: 7000,
    foregroundService: {
      notificationTitle: "MoveX driver mode",
      notificationBody: "Live location is active for trip matching."
    }
  });
  return true;
};

