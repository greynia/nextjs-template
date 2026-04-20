import type { UserRole } from "@/types/auth";

interface MockUser {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export const MOCK_USERS: MockUser[] = [
  {
    id: 1,
    name: "Admin",
    email: "admin@example.com",
    password: "password123",
    role: "ADMIN",
  },
  {
    id: 2,
    name: "User",
    email: "user@example.com",
    password: "password123",
    role: "USER",
  },
];

export function findUserByCredentials(
  email: string,
  password: string
): MockUser | undefined {
  return MOCK_USERS.find((u) => u.email === email && u.password === password);
}

export function findUserById(id: number): MockUser | undefined {
  return MOCK_USERS.find((u) => u.id === id);
}
