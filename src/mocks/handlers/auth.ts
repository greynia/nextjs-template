import { delay, http, HttpResponse } from "msw";
import { findUserByCredentials, findUserById } from "@/mocks/data/users";
import { HEADER_MOCK_USER_ID } from "@/constants/app.constant";
import type { LoginRequest, RefreshRequest } from "@/types/auth";
import { mockErrorBody } from "./utils";

const MOCK_REFRESH_PREFIX = "mock-refresh.";

export const authHandlers = [
  http.post("/api/auth/login", async ({ request }) => {
    await delay(250);
    const { email, password } = (await request.json()) as LoginRequest;
    const user = findUserByCredentials(email, password);

    if (!user) {
      return HttpResponse.json(
        mockErrorBody("INVALID_CREDENTIALS", "Invalid email or password"),
        { status: 401 }
      );
    }

    return HttpResponse.json(
      {
        accessToken: `mock-jwt.${user.id}`,
        refreshToken: `${MOCK_REFRESH_PREFIX}${user.id}`,
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
      },
      { status: 200 }
    );
  }),

  http.post("/api/auth/refresh", async ({ request }) => {
    await delay(150);
    const { refreshToken } = (await request.json()) as RefreshRequest;

    if (!refreshToken?.startsWith(MOCK_REFRESH_PREFIX)) {
      return HttpResponse.json(
        mockErrorBody("INVALID_REFRESH_TOKEN", "Invalid refresh token"),
        { status: 401 }
      );
    }

    const userId = Number(refreshToken.slice(MOCK_REFRESH_PREFIX.length));
    const user = Number.isInteger(userId) && userId > 0 ? findUserById(userId) : undefined;

    if (!user) {
      return HttpResponse.json(
        mockErrorBody("INVALID_REFRESH_TOKEN", "User not found"),
        { status: 401 }
      );
    }

    return HttpResponse.json(
      {
        accessToken: `mock-jwt.${user.id}`,
        refreshToken: `${MOCK_REFRESH_PREFIX}${user.id}`,
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
      },
      { status: 200 }
    );
  }),

  http.post("/api/auth/logout", async () => {
    await delay(100);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get("/api/auth/me", async ({ request }) => {
    await delay(150);
    const userId = Number(request.headers.get(HEADER_MOCK_USER_ID));

    if (!Number.isInteger(userId) || userId <= 0) {
      return HttpResponse.json(
        mockErrorBody("UNAUTHORIZED", "Mock session is missing"),
        { status: 401 }
      );
    }

    const user = findUserById(userId);

    if (!user) {
      return HttpResponse.json(
        mockErrorBody("RESOURCE_NOT_FOUND", "User not found"),
        { status: 404 }
      );
    }

    return HttpResponse.json(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      { status: 200 }
    );
  }),
];
