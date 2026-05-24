import axios from "axios";
import { webEnv } from "./env";

export const api = axios.create({
  baseURL: webEnv.apiUrl,
  timeout: 15000
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("movex.accessToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (typeof window === "undefined" || error.response?.status !== 401 || original?._retry || original?.url?.includes("/auth/refresh")) {
      return Promise.reject(error);
    }

    original._retry = true;
    refreshPromise ??= api
      .post("/auth/refresh", { refreshToken: localStorage.getItem("movex.refreshToken") })
      .then((res) => {
        const token = res.data?.data?.accessToken as string | undefined;
        const refreshToken = res.data?.data?.refreshToken as string | undefined;
        if (token) localStorage.setItem("movex.accessToken", token);
        if (refreshToken) localStorage.setItem("movex.refreshToken", refreshToken);
        return token ?? null;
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
