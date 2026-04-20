"use client";

import { useTranslations } from "next-intl";
import { TaskList } from "@/features/task/components/TaskList";

export default function TasksPage() {
  const t = useTranslations("Task.List");

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{t("Title")}</h1>
      <TaskList />
    </div>
  );
}
