export const HEADER_ACCEPT_LANGUAGE = "Accept-Language";
export const HEADER_REQUEST_ID = "X-Request-ID";
export const HEADER_MOCK_USER_ID = "X-Mock-User-Id";

export const LOCALE_COOKIE = "NEXT_LOCALE";
export const AUTH_MARKER_COOKIE = "auth-marker";
export const REFRESH_TOKEN_KEY = "refresh_token";
export const HEADER_AUTHORIZATION = "Authorization";

export const HTTP_STATUS = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;
