import ApiService from "@/lib/api-service";
import type { LoginRequest, LoginResponse, MeResponse, RefreshRequest } from "@/types/auth";

const AuthService = {
  signIn(data: LoginRequest): Promise<LoginResponse> {
    return ApiService.fetchData<LoginResponse, LoginRequest>({
      url: "/auth/login",
      method: "POST",
      data,
    });
  },

  signOut(): Promise<void> {
    return ApiService.fetchData<void>({
      url: "/auth/logout",
      method: "POST",
    });
  },

  getMe(): Promise<MeResponse> {
    return ApiService.fetchData<MeResponse>({
      url: "/auth/me",
      method: "GET",
    });
  },

  refresh(data: RefreshRequest): Promise<LoginResponse> {
    return ApiService.fetchData<LoginResponse, RefreshRequest>({
      url: "/auth/refresh",
      method: "POST",
      data,
    });
  },
};

export default AuthService;
