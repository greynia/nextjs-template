import axios, { isAxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from "axios";
import { appConfig } from "@/configs/app.config";
import {
  HEADER_ACCEPT_LANGUAGE,
  HEADER_AUTHORIZATION,
  HEADER_MOCK_USER_ID,
  HEADER_REQUEST_ID,
  HTTP_STATUS,
  LOCALE_COOKIE,
  REFRESH_TOKEN_KEY,
} from "@/constants/app.constant";
import { routing } from "@/i18n/routing";
import { useAuthStore } from "@/stores/auth-store";
import { useToastStore } from "@/stores/toast-store";
import type { ApiErrorResponse } from "@/types/common";
import type { LoginResponse } from "@/types/auth";
import { getVanillaTranslator } from "./i18n-vanilla";
import { clearAuthMarker, isMockApiEnabled, parseMockUserIdFromToken } from "./mock-api";

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let isRefreshing = false;
type QueueItem = { resolve: (token: string) => void; reject: (err: unknown) => void };
const refreshQueue: QueueItem[] = [];

function processQueue(token: string | null, err: unknown = null): void {
  refreshQueue.forEach(({ resolve, reject }) => {
    if (token) resolve(token);
    else reject(err);
  });
  refreshQueue.length = 0;
}

function performLogout(): void {
  if (typeof localStorage !== "undefined") {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
  clearAuthMarker();
  useAuthStore.getState().clearAuth();
  if (typeof window !== "undefined") {
    window.location.assign(appConfig.routes.login);
  }
}

function readLocaleCookie(): string {
  if (typeof document === "undefined") return routing.defaultLocale;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : routing.defaultLocale;
}

function generateRequestId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const BaseService: AxiosInstance = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: 15000,
});

BaseService.interceptors.request.use((config) => {
  config.headers.set(HEADER_ACCEPT_LANGUAGE, readLocaleCookie());
  config.headers.set(HEADER_REQUEST_ID, generateRequestId());

  const { accessToken } = useAuthStore.getState();
  if (accessToken) {
    config.headers.set(HEADER_AUTHORIZATION, `Bearer ${accessToken}`);
  }

  if (isMockApiEnabled()) {
    const userId = parseMockUserIdFromToken(accessToken);
    if (userId) {
      config.headers.set(HEADER_MOCK_USER_ID, String(userId));
    } else {
      config.headers.delete(HEADER_MOCK_USER_ID);
    }
  }

  return config;
});

BaseService.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!isAxiosError<ApiErrorResponse>(error)) {
      return Promise.reject(error);
    }

    const status = error.response?.status;
    const isNetworkError = !error.response;
    const isLoginPage =
      typeof window !== "undefined" &&
      window.location.pathname.endsWith(appConfig.routes.login);
    const originalRequest = error.config as RetryableConfig | undefined;

    if (status === HTTP_STATUS.UNAUTHORIZED && !isLoginPage && originalRequest && !originalRequest._retry) {
      const refreshToken =
        typeof localStorage !== "undefined"
          ? localStorage.getItem(REFRESH_TOKEN_KEY)
          : null;

      if (!refreshToken) {
        performLogout();
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise<unknown>((resolve, reject) => {
          refreshQueue.push({
            resolve: (token) => {
              originalRequest._retry = true;
              originalRequest.headers.set(HEADER_AUTHORIZATION, `Bearer ${token}`);
              resolve(BaseService(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axios.post<LoginResponse>(
          `${appConfig.apiBaseUrl}/auth/refresh`,
          { refreshToken }
        );
        const { accessToken: newToken, refreshToken: newRefreshToken, user } = data;
        localStorage.setItem(REFRESH_TOKEN_KEY, newRefreshToken);
        useAuthStore.getState().setAuth(user, newToken);
        processQueue(newToken);
        originalRequest.headers.set(HEADER_AUTHORIZATION, `Bearer ${newToken}`);
        return BaseService(originalRequest);
      } catch (refreshError) {
        processQueue(null, refreshError);
        performLogout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    if (status === HTTP_STATUS.FORBIDDEN) {
      const t = getVanillaTranslator("Common.Notification");
      useToastStore.getState().error(t("Forbidden"));
    } else if (isNetworkError) {
      const t = getVanillaTranslator("Common.Notification");
      useToastStore.getState().error(t("NetworkError"));
    } else if (status && status >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
      const t = getVanillaTranslator("Common.Notification");
      useToastStore.getState().error(t("ServerError"));
    }

    return Promise.reject(error);
  }
);

export default BaseService;
