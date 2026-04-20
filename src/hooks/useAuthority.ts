import { useAuthStore } from "@/stores/auth-store";
import type { UserRole } from "@/types/auth";

export function useAuthority(allowedRoles: UserRole[]): boolean {
  const user = useAuthStore((s) => s.user);
  if (!user) return false;
  return allowedRoles.includes(user.role);
}
