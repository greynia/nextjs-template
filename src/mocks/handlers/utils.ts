export function mockErrorBody(errorCode: string, message: string) {
  return {
    errorCode,
    message,
    errors: [] as { field: string; message: string }[],
    timestamp: new Date().toISOString(),
    requestId: crypto.randomUUID(),
  };
}

export function mockValidationErrorBody(fieldErrors: Record<string, string>) {
  return {
    errorCode: "VALIDATION_ERROR",
    message: "Request validation failed.",
    errors: Object.entries(fieldErrors).map(([field, message]) => ({ field, message })),
    timestamp: new Date().toISOString(),
    requestId: crypto.randomUUID(),
  };
}
