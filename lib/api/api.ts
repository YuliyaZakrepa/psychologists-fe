import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/lib/store/authStore";

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

const REFRESH_URL = "/auth/session";
const SKIP_REFRESH_URLS = [REFRESH_URL, "/auth/login", "/auth/register"];

let refreshPromise: Promise<boolean> | null = null;

function refreshSession(): Promise<boolean> {
  refreshPromise ??= api
    .get<{ success: boolean }>(REFRESH_URL)
    .then((res) => Boolean(res.data?.success))
    .catch(() => false)
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined;

    const shouldRefresh =
      error.response?.status === 401 &&
      !!original &&
      !original._retry &&
      !SKIP_REFRESH_URLS.some((url) => original.url?.startsWith(url));

    if (!shouldRefresh || !original) {
      return Promise.reject(error);
    }

    original._retry = true;

    const refreshed = await refreshSession();

    if (!refreshed) {
      useAuthStore.getState().clearUser();
      return Promise.reject(error);
    }

    return api(original);
  }
);
