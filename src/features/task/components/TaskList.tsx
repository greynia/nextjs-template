"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useTaskList } from "../hooks/useTaskList";
import { useStartTask, useCompleteTask, useCancelTask, useAssignTask } from "../hooks/useTaskMutation";
import { useUsers } from "../hooks/useUsers";
import { useAuthStore } from "@/stores/auth-store";
import type { Task, TaskStatus } from "../types/task";

const STATUS_STYLES: Record<TaskStatus, string> = {
  TODO: "bg-zinc-100 text-zinc-600",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  DONE: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-500",
};

export function TaskList() {
  const t = useTranslations("Task.List");
  const tStatus = useTranslations("Task.Status");
  const tActions = useTranslations("Task.List.Actions");

  const user = useAuthStore((s) => s.user);
  const isAdmin = user?.role === "ADMIN";

  const { data, isLoading, isError, page, setPage } = useTaskList();
  const { data: users = [] } = useUsers();

  const startMutation = useStartTask();
  const completeMutation = useCompleteTask();
  const cancelMutation = useCancelTask();
  const assignMutation = useAssignTask();

  if (isLoading) return <div className="text-sm text-zinc-500">{t("Loading")}</div>;
  if (isError) return <div className="text-sm text-red-500">{t("Error")}</div>;

  const tasks = data?.items ?? [];

  const canTransition = (task: Task) =>
    isAdmin || task.assignee?.id === user?.id;

  const isTerminal = (status: TaskStatus) =>
    status === "DONE" || status === "CANCELLED";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/tasks/new"
          className="ml-auto rounded-md bg-zinc-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          {t("New")}
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p className="text-sm text-zinc-400">{t("Empty")}</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-left text-zinc-500">
              <th className="py-2 pr-4 font-medium">{t("Table.Title")}</th>
              <th className="py-2 pr-4 font-medium">{t("Table.Status")}</th>
              <th className="py-2 pr-4 font-medium">{t("Table.Assignee")}</th>
              <th className="py-2 pr-4 font-medium">{t("Table.CreatedBy")}</th>
              <th className="py-2 font-medium">{t("Table.Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b border-zinc-100">
                <td className="py-2 pr-4 font-medium text-zinc-900">{task.title}</td>

                <td className="py-2 pr-4">
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[task.status]}`}>
                    {tStatus(task.status)}
                  </span>
                </td>

                {/* Assignee cell: ADMIN on non-terminal tasks gets a select */}
                <td className="py-2 pr-4">
                  {isAdmin && !isTerminal(task.status) ? (
                    <select
                      value={task.assignee?.id ?? ""}
                      onChange={(e) => {
                        const assigneeId = Number(e.target.value);
                        if (assigneeId) {
                          assignMutation.mutate({ taskId: task.id, assigneeId });
                        }
                      }}
                      disabled={assignMutation.isPending}
                      className="rounded border border-zinc-300 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-500 disabled:opacity-50"
                    >
                      <option value="">{t("Table.AssignPlaceholder")}</option>
                      {users.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-zinc-500">
                      {task.assignee?.name ?? t("Table.Unassigned")}
                    </span>
                  )}
                </td>

                <td className="py-2 pr-4">
                  <span className="text-zinc-500">
                    {task.createdBy?.name ?? "—"}
                  </span>
                </td>

                {/* Action buttons based on status + permission */}
                <td className="py-2 space-x-2">
                  {canTransition(task) && task.status === "TODO" && (
                    <button
                      type="button"
                      onClick={() => startMutation.mutate(task.id)}
                      disabled={startMutation.isPending}
                      className="text-xs text-blue-600 hover:underline disabled:opacity-50"
                    >
                      {tActions("Start")}
                    </button>
                  )}
                  {canTransition(task) && task.status === "IN_PROGRESS" && (
                    <button
                      type="button"
                      onClick={() => completeMutation.mutate(task.id)}
                      disabled={completeMutation.isPending}
                      className="text-xs text-green-600 hover:underline disabled:opacity-50"
                    >
                      {tActions("Complete")}
                    </button>
                  )}
                  {canTransition(task) && !isTerminal(task.status) && (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(task.title)) cancelMutation.mutate(task.id);
                      }}
                      disabled={cancelMutation.isPending}
                      className="text-xs text-red-500 hover:underline disabled:opacity-50"
                    >
                      {tActions("Cancel")}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {data && data.totalPages > 1 && (
        <div className="flex items-center gap-2 text-sm">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="rounded border border-zinc-300 px-3 py-1 disabled:opacity-40"
          >
            {t("Pagination.Prev")}
          </button>
          <span className="text-zinc-500">
            {page} / {data.totalPages}
          </span>
          <button
            type="button"
            disabled={page === data.totalPages}
            onClick={() => setPage(page + 1)}
            className="rounded border border-zinc-300 px-3 py-1 disabled:opacity-40"
          >
            {t("Pagination.Next")}
          </button>
        </div>
      )}
    </div>
  );
}
