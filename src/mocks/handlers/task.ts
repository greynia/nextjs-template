import { delay, http, HttpResponse } from "msw";
import {
  getMockTasks,
  findMockTaskById,
  addMockTask,
  updateMockTask,
} from "@/mocks/data/tasks";
import { MOCK_USERS } from "@/mocks/data/users";
import type { CreateTaskRequest, AssignTaskRequest } from "@/features/task/types/task";
import { mockErrorBody, mockValidationErrorBody } from "./utils";

const PAGE_SIZE = 20;

export const taskHandlers = [
  http.get("/api/tasks", async ({ request }) => {
    await delay(150);
    const url = new URL(request.url);
    const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
    const all = getMockTasks();
    const start = (page - 1) * PAGE_SIZE;
    const items = all.slice(start, start + PAGE_SIZE);
    return HttpResponse.json({
      items,
      currentPage: page,
      totalCount: all.length,
      pageSize: PAGE_SIZE,
      totalPages: Math.max(1, Math.ceil(all.length / PAGE_SIZE)),
    });
  }),

  http.get("/api/tasks/:taskId", async ({ params }) => {
    await delay(100);
    const task = findMockTaskById(Number(params.taskId));
    if (!task) {
      return HttpResponse.json(mockErrorBody("TASK_NOT_FOUND", "Task not found"), { status: 404 });
    }
    return HttpResponse.json(task);
  }),

  http.post("/api/tasks", async ({ request }) => {
    await delay(250);
    const { title, description, assigneeId } = (await request.json()) as CreateTaskRequest;
    if (!title?.trim()) {
      return HttpResponse.json(mockValidationErrorBody({ title: "must not be blank" }), { status: 400 });
    }
    const assignee = assigneeId
      ? MOCK_USERS.find((u) => u.id === assigneeId) ?? null
      : null;
    const authHeader = request.headers.get("Authorization") ?? "";
    const tokenMatch = authHeader.match(/^Bearer mock-jwt\.(\d+)$/);
    const actorId = tokenMatch ? Number(tokenMatch[1]) : null;
    const actor = actorId ? MOCK_USERS.find((u) => u.id === actorId) ?? null : null;
    const task = addMockTask({
      title: title.trim(),
      description: description?.trim() || null,
      status: "TODO",
      assignee: assignee
        ? { id: assignee.id, email: assignee.email, name: assignee.name, role: assignee.role }
        : null,
      createdBy: actor ? { id: actor.id, name: actor.name } : null,
    });
    return HttpResponse.json(task, { status: 201 });
  }),

  http.patch("/api/tasks/:taskId/start", async ({ params }) => {
    await delay(150);
    const task = findMockTaskById(Number(params.taskId));
    if (!task) return HttpResponse.json(mockErrorBody("TASK_NOT_FOUND", "Task not found"), { status: 404 });
    if (task.status !== "TODO") {
      return HttpResponse.json(mockErrorBody("TASK_RULE_VIOLATION", "Only TODO tasks can be started"), { status: 400 });
    }
    return HttpResponse.json(updateMockTask(task.id, { status: "IN_PROGRESS" }));
  }),

  http.patch("/api/tasks/:taskId/complete", async ({ params }) => {
    await delay(150);
    const task = findMockTaskById(Number(params.taskId));
    if (!task) return HttpResponse.json(mockErrorBody("TASK_NOT_FOUND", "Task not found"), { status: 404 });
    if (task.status !== "IN_PROGRESS") {
      return HttpResponse.json(mockErrorBody("TASK_RULE_VIOLATION", "Only IN_PROGRESS tasks can be completed"), { status: 400 });
    }
    return HttpResponse.json(updateMockTask(task.id, { status: "DONE" }));
  }),

  http.patch("/api/tasks/:taskId/cancel", async ({ params }) => {
    await delay(150);
    const task = findMockTaskById(Number(params.taskId));
    if (!task) return HttpResponse.json(mockErrorBody("TASK_NOT_FOUND", "Task not found"), { status: 404 });
    if (task.status === "DONE" || task.status === "CANCELLED") {
      return HttpResponse.json(mockErrorBody("TASK_RULE_VIOLATION", "Terminal tasks cannot be cancelled"), { status: 400 });
    }
    return HttpResponse.json(updateMockTask(task.id, { status: "CANCELLED" }));
  }),

  http.patch("/api/tasks/:taskId/assign", async ({ params, request }) => {
    await delay(150);
    const task = findMockTaskById(Number(params.taskId));
    if (!task) return HttpResponse.json(mockErrorBody("TASK_NOT_FOUND", "Task not found"), { status: 404 });
    if (task.status === "DONE" || task.status === "CANCELLED") {
      return HttpResponse.json(mockErrorBody("TASK_RULE_VIOLATION", "Terminal tasks cannot be reassigned"), { status: 400 });
    }
    const { assigneeId } = (await request.json()) as AssignTaskRequest;
    const user = MOCK_USERS.find((u) => u.id === assigneeId);
    if (!user) return HttpResponse.json(mockErrorBody("ASSIGNEE_NOT_FOUND", "Assignee not found"), { status: 404 });
    return HttpResponse.json(
      updateMockTask(task.id, {
        assignee: { id: user.id, email: user.email, name: user.name, role: user.role },
      })
    );
  }),

  http.get("/api/users", async () => {
    await delay(100);
    return HttpResponse.json(
      MOCK_USERS.map((u) => ({ id: u.id, email: u.email, name: u.name, role: u.role }))
    );
  }),
];
