import { isAxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@/i18n/navigation";
import AuthService from "@/services/auth.service";
import { useAuthStore } from "@/stores/auth-store";
import { useToastStore } from "@/stores/toast-store";
import { HTTP_STATUS, REFRESH_TOKEN_KEY } from "@/constants/app.constant";
import { appConfig } from "@/configs/app.config";
import type { LoginRequest } from "@/types/auth";
import { clearAuthMarker, persistAuthMarker } from "@/lib/mock-api";

export class LoginFailedError extends Error {
  constructor(public readonly code: string) {
    super(code);
    this.name = "LoginFailedError";
  }
}

export function useAuth() {
  const router = useRouter();
  const tNotification = useTranslations("Common.Notification");
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const setAuth = useAuthStore((s) => s.setAuth);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const signIn = async (credentials: LoginRequest) => {
    try {
      const data = await AuthService.signIn(credentials);
      localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
      persistAuthMarker();
      setAuth(data.user, data.accessToken);
      useToastStore.getState().success(tNotification("LoginSuccess"));
      router.push("/");
    } catch (err) {
      if (
        isAxiosError(err) &&
        (err.response?.status === HTTP_STATUS.UNAUTHORIZED ||
          err.response?.status === HTTP_STATUS.BAD_REQUEST)
      ) {
        throw new LoginFailedError(err.response.data?.code ?? "Default");
      }
      throw err;
    }
  };

  const signOut = async () => {
    try {
      await AuthService.signOut();
    } finally {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
      clearAuthMarker();
      queryClient.clear();
      clearAuth();
      useToastStore.getState().info(tNotification("LogoutSuccess"));
      router.push(appConfig.routes.login);
    }
  };

  return {
    user,
    authenticated: !!user,
    signIn,
    signOut,
  };
}
