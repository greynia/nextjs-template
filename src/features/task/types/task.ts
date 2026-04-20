import type { UserRole } from "@/types/auth";

export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE" | "CANCELLED";

export interface TaskAssignee {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

export interface TaskAuditActor {
  id: number;
  name: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  assignee: TaskAssignee | null;
  createdAt: string;
  updatedAt: string;
  createdBy: TaskAuditActor | null;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  assigneeId?: number;
}

export interface AssignTaskRequest {
  assigneeId: number;
}
