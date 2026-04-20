"use client";

import { useTranslations } from "next-intl";

export default function ModulePage() {
  const t = useTranslations("Sidebar");

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{t("Module")}</h1>
      <p className="text-sm text-zinc-500">Placeholder — implement module here.</p>
    </div>
  );
}
