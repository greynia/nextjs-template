import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useToastStore } from "@/stores/toast-store";
import TaskService from "../services/task.service";
import type { CreateTaskRequest, AssignTaskRequest } from "../types/task";

export function useCreateTask() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const t = useTranslations("Task.Mutation");

  return useMutation({
    mutationFn: (data: CreateTaskRequest) => TaskService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      useToastStore.getState().success(t("CreateSuccess"));
      router.push("/tasks");
    },
  });
}

export function useStartTask() {
  const queryClient = useQueryClient();
  const t = useTranslations("Task.Mutation");

  return useMutation({
    mutationFn: (taskId: number) => TaskService.start(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      useToastStore.getState().success(t("StartSuccess"));
    },
  });
}

export function useCompleteTask() {
  const queryClient = useQueryClient();
  const t = useTranslations("Task.Mutation");

  return useMutation({
    mutationFn: (taskId: number) => TaskService.complete(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      useToastStore.getState().success(t("CompleteSuccess"));
    },
  });
}

export function useCancelTask() {
  const queryClient = useQueryClient();
  const t = useTranslations("Task.Mutation");

  return useMutation({
    mutationFn: (taskId: number) => TaskService.cancel(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      useToastStore.getState().success(t("CancelSuccess"));
    },
  });
}

export function useAssignTask() {
  const queryClient = useQueryClient();
  const t = useTranslations("Task.Mutation");

  return useMutation({
    mutationFn: ({ taskId, ...data }: { taskId: number } & AssignTaskRequest) =>
      TaskService.assign(taskId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      useToastStore.getState().success(t("AssignSuccess"));
    },
  });
}
