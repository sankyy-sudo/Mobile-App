type WebEnv = {
  apiUrl: string;
  socketUrl: string;
  googleMapsApiKey: string;
};

const validateUrl = (name: string, value: string) => {
  try {
    return new URL(value).toString().replace(/\/$/, "");
  } catch {
    throw new Error(`${name} must be a valid URL`);
  }
};

export const webEnv: WebEnv = {
  apiUrl: validateUrl("NEXT_PUBLIC_API_URL", process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1"),
  socketUrl: validateUrl("NEXT_PUBLIC_SOCKET_URL", process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:4000"),
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? ""
};
