import { io } from "socket.io-client";
import { mobileEnv } from "./env";
import { useAuthStore } from "../store/auth.store";

export const createMoveXSocket = () => {
  const token = useAuthStore.getState().session?.accessToken;
  return io(mobileEnv.socketUrl, {
    auth: { token },
    transports: ["websocket"],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 600,
    reconnectionDelayMax: 6000,
    timeout: 12000
  });
};
