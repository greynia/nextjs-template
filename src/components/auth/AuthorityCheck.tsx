"use client";

import type { ReactNode } from "react";
import { useAuthority } from "@/hooks/useAuthority";
import type { UserRole } from "@/types/auth";

interface AuthorityCheckProps {
  /** Roles that are allowed. User must have at least one (OR logic). */
  authority: UserRole[];
  children: ReactNode;
  /** Rendered when the user lacks the required role. Defaults to null (hidden). */
  fallback?: ReactNode;
}

/**
 * Action-level authority gate.
 * For page-level access control (redirect), use useAuthority() + router.replace().
 *
 * Usage:
 *   <AuthorityCheck authority={["ADMIN"]}>
 *     <Button>Delete</Button>
 *   </AuthorityCheck>
 *
 * NOTE: this is a provisional implementation pending Gate C resolution.
 * See docs/decisions/permission-api.md for open questions.
 */
export function AuthorityCheck({
  authority,
  children,
  fallback = null,
}: AuthorityCheckProps) {
  const hasAuthority = useAuthority(authority);
  if (!hasAuthority) return <>{fallback}</>;
  return <>{children}</>;
}
