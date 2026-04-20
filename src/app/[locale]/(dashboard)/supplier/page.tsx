"use client";

import { useTranslations } from "next-intl";
import { SupplierList } from "@/features/supplier/components/SupplierList";

export default function SupplierListPage() {
  const t = useTranslations("Supplier.List");

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{t("Title")}</h1>
      <SupplierList />
    </div>
  );
}
