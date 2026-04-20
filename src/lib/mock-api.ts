import { AUTH_MARKER_COOKIE } from "@/constants/app.constant";

const MOCK_JWT_PREFIX = "mock-jwt.";

export function isMockApiEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_MSW === "true";
}

export function persistAuthMarker(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_MARKER_COOKIE}=1; Path=/; Max-Age=2592000; SameSite=Lax`;
}

export function clearAuthMarker(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_MARKER_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function parseMockUserIdFromToken(token: string | null | undefined): number | null {
  if (!token?.startsWith(MOCK_JWT_PREFIX)) return null;
  const rawId = token.slice(MOCK_JWT_PREFIX.length);
  const userId = Number(rawId);
  return Number.isInteger(userId) && userId > 0 ? userId : null;
}
