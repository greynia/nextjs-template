"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { taskSchema, type TaskFormValues } from "../validations/task.schema";
import { useUsers } from "../hooks/useUsers";
import { useAuthStore } from "@/stores/auth-store";
import { applyApiFieldErrors } from "@/lib/api-error";

interface TaskFormProps {
  onSubmit: (values: TaskFormValues) => Promise<void>;
  isSubmitting?: boolean;
}

export function TaskForm({ onSubmit, isSubmitting = false }: TaskFormProps) {
  const t = useTranslations("Task.Form");
  const tErrors = useTranslations("Task.Form.Errors");
  const router = useRouter();
  const isAdmin = useAuthStore((s) => s.user?.role === "ADMIN");
  const { data: users = [] } = useUsers();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", description: "" },
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    try {
      await onSubmit(values);
    } catch (error) {
      applyApiFieldErrors(error, setError);
    }
  });

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4 max-w-md">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-zinc-700">
          {t("Fields.Title")}
        </label>
        <input
          id="title"
          {...register("title")}
          className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
        {errors.title?.message && (
          <p className="mt-1 text-xs text-red-600">
            {errors.title.type === "server"
              ? errors.title.message
              : tErrors(errors.title.message as Parameters<typeof tErrors>[0])}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-zinc-700">
          {t("Fields.Description")}
        </label>
        <textarea
          id="description"
          rows={4}
          {...register("description")}
          className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
        {errors.description?.message && (
          <p className="mt-1 text-xs text-red-600">
            {errors.description.type === "server"
              ? errors.description.message
              : tErrors(errors.description.message as Parameters<typeof tErrors>[0])}
          </p>
        )}
      </div>

      {isAdmin && (
        <div>
          <label htmlFor="assigneeId" className="block text-sm font-medium text-zinc-700">
            {t("Fields.Assignee")}
          </label>
          <select
            id="assigneeId"
            {...register("assigneeId", { setValueAs: (v) => (v === "" ? undefined : Number(v)) })}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
          >
            <option value="">{t("Fields.AssigneePlaceholder")}</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          {isSubmitting ? t("Saving") : t("Save")}
        </button>
        <button
          type="button"
          onClick={() => router.push("/tasks")}
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          {t("Cancel")}
        </button>
      </div>
    </form>
  );
}
