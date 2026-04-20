import ApiService from "@/lib/api-service";
import type { PageResponse } from "@/types/common";
import type { Task, CreateTaskRequest, AssignTaskRequest, TaskAssignee } from "../types/task";

const TaskService = {
  list(page = 1): Promise<PageResponse<Task>> {
    return ApiService.fetchData({ url: "/tasks", method: "GET", params: { page, pageSize: 20 } });
  },

  getById(id: number): Promise<Task> {
    return ApiService.fetchData({ url: `/tasks/${id}`, method: "GET" });
  },

  create(data: CreateTaskRequest): Promise<Task> {
    return ApiService.fetchData({ url: "/tasks", method: "POST", data });
  },

  start(id: number): Promise<Task> {
    return ApiService.fetchData({ url: `/tasks/${id}/start`, method: "PATCH" });
  },

  complete(id: number): Promise<Task> {
    return ApiService.fetchData({ url: `/tasks/${id}/complete`, method: "PATCH" });
  },

  cancel(id: number): Promise<Task> {
    return ApiService.fetchData({ url: `/tasks/${id}/cancel`, method: "PATCH" });
  },

  assign(id: number, data: AssignTaskRequest): Promise<Task> {
    return ApiService.fetchData({ url: `/tasks/${id}/assign`, method: "PATCH", data });
  },

  listUsers(): Promise<TaskAssignee[]> {
    return ApiService.fetchData({ url: "/users", method: "GET" });
  },
};

export default TaskService;
