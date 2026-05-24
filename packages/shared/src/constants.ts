export const MOVEX_ROLES = ["USER", "DRIVER", "ADMIN"] as const;
export const RIDE_STATUSES = [
  "REQUESTED",
  "MATCHING",
  "ACCEPTED",
  "DRIVER_ARRIVED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED"
] as const;

export const socketEvents = {
  joinUser: "user:join",
  joinDriver: "driver:join",
  locationUpdate: "driver:location:update",
  rideRequested: "ride:requested",
  rideAccepted: "ride:accepted",
  rideStatus: "ride:status",
  etaUpdate: "ride:eta:update",
  sosRaised: "sos:raised"
} as const;

