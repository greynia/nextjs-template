import { isAxiosError } from "axios";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { ApiErrorResponse } from "@/types/common";

export function applyApiFieldErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>
): void {
  if (!isAxiosError<ApiErrorResponse>(error)) return;
  for (const { field, message } of error.response?.data?.errors ?? []) {
    setError(field as Path<T>, { type: "server", message });
  }
}
