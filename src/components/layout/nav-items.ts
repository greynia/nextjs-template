import type { UserRole } from "@/types/auth";

export type NavItem = {
  labelKey: string;
  href: string;
  roles: UserRole[];
};

export const NAV_ITEMS: NavItem[] = [
  {
    labelKey: "Sidebar.Supplier",
    href: "/supplier",
    roles: ["ADMIN", "USER"],
  },
  {
    labelKey: "Sidebar.Task",
    href: "/tasks",
    roles: ["ADMIN", "USER"],
  },
];

export function filterNavItemsByRole(
  items: NavItem[],
  role: UserRole | null | undefined
): NavItem[] {
  if (!role) return [];
  return items.filter((item) => item.roles.includes(role));
}
