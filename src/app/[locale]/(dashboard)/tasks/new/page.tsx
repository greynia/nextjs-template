"use client";

import { useTranslations } from "next-intl";
import { TaskForm } from "@/features/task/components/TaskForm";
import { useCreateTask } from "@/features/task/hooks/useTaskMutation";
import type { TaskFormValues } from "@/features/task/validations/task.schema";

export default function TaskNewPage() {
  const t = useTranslations("Task.Form");
  const createMutation = useCreateTask();

  const handleSubmit = async (values: TaskFormValues) => {
    await createMutation.mutateAsync(values);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{t("TitleNew")}</h1>
      <TaskForm onSubmit={handleSubmit} isSubmitting={createMutation.isPending} />
    </div>
  );
}
