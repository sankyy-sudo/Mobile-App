import axios from "axios";
import { mobileEnv } from "./env";
import { useAuthStore } from "../store/auth.store";

export const api = axios.create({
  baseURL: mobileEnv.apiUrl,
  timeout: 15000
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().session?.accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status !== 401 || original?._retry || original?.url?.includes("/auth/refresh")) return Promise.reject(error);

    original._retry = true;
    const refreshToken = useAuthStore.getState().session?.refreshToken;
    if (!refreshToken) return Promise.reject(error);

    refreshPromise ??= api
      .post("/auth/refresh", { refreshToken })
      .then((res) => {
        const current = useAuthStore.getState().session;
        const accessToken = res.data?.data?.accessToken as string | undefined;
        const nextRefreshToken = res.data?.data?.refreshToken as string | undefined;
        if (!current || !accessToken || !nextRefreshToken) return null;
        useAuthStore.getState().setSession({ ...current, accessToken, refreshToken: nextRefreshToken });
        return accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });

    const token = await refreshPromise;
    if (!token) return Promise.reject(error);
    original.headers.Authorization = `Bearer ${token}`;
    return api(original);
  }
);
