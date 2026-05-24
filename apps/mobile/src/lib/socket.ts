import { io } from "socket.io-client";
import { useAuthStore } from "../store/auth.store";

export const createMoveXSocket = () => {
  const token = useAuthStore.getState().session?.accessToken;
  return io(process.env.EXPO_PUBLIC_SOCKET_URL ?? "http://localhost:4000", {
    auth: { token },
    transports: ["websocket"]
  });
};

