import type { Task } from "@/features/task/types/task";

export const MOCK_TASKS: Task[] = [
  {
    id: 1,
    title: "審核 SUP-003 重啟申請",
    description: "亞太供應鏈有限公司申請重新啟用，需確認財務狀況與合規文件",
    status: "TODO",
    assignee: null,
    createdAt: "2024-04-01T09:00:00Z",
    updatedAt: "2024-04-01T09:00:00Z",
    createdBy: { id: 1, name: "Admin" },
  },
  {
    id: 2,
    title: "更新 Q2 供應商評估表",
    description: null,
    status: "TODO",
    assignee: { id: 2, email: "user@example.com", name: "User", role: "USER" },
    createdAt: "2024-04-02T10:00:00Z",
    updatedAt: "2024-04-02T10:00:00Z",
    createdBy: { id: 1, name: "Admin" },
  },
  {
    id: 3,
    title: "採購訂單 PO-2024-089 規格確認",
    description: "確認零件規格與交期，需與供應商確認",
    status: "IN_PROGRESS",
    assignee: { id: 1, email: "admin@example.com", name: "Admin", role: "ADMIN" },
    createdAt: "2024-04-03T08:00:00Z",
    updatedAt: "2024-04-05T14:00:00Z",
    createdBy: { id: 1, name: "Admin" },
  },
  {
    id: 4,
    title: "倉儲盤點報告 2024-Q1",
    description: null,
    status: "DONE",
    assignee: { id: 2, email: "user@example.com", name: "User", role: "USER" },
    createdAt: "2024-03-10T09:00:00Z",
    updatedAt: "2024-03-31T17:00:00Z",
    createdBy: { id: 1, name: "Admin" },
  },
  {
    id: 5,
    title: "臨時供應商緊急採購（已取消）",
    description: "因原計劃調整，此任務不再需要",
    status: "CANCELLED",
    assignee: null,
    createdAt: "2024-03-20T11:00:00Z",
    updatedAt: "2024-03-21T09:00:00Z",
    createdBy: { id: 1, name: "Admin" },
  },
];

let nextId = MOCK_TASKS.length + 1;

export function getMockTasks(): Task[] {
  return [...MOCK_TASKS];
}

export function findMockTaskById(id: number): Task | undefined {
  return MOCK_TASKS.find((t) => t.id === id);
}

export function addMockTask(data: Omit<Task, "id" | "createdAt" | "updatedAt">): Task {
  const task: Task = {
    ...data,
    id: nextId++,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_TASKS.push(task);
  return task;
}

export function updateMockTask(id: number, updates: Partial<Task>): Task | undefined {
  const index = MOCK_TASKS.findIndex((t) => t.id === id);
  if (index === -1) return undefined;
  MOCK_TASKS[index] = { ...MOCK_TASKS[index], ...updates, updatedAt: new Date().toISOString() };
  return MOCK_TASKS[index];
}
