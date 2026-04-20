"use client";

import { use } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useSupplierDetail } from "@/features/supplier/hooks/useSupplierDetail";
import { AuthorityCheck } from "@/components/auth/AuthorityCheck";

export default function SupplierDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = useTranslations("Supplier.Detail");
  const tStatus = useTranslations("Supplier.Status");
  const { id } = use(params);
  const supplierId = Number(id);
  const { data: supplier, isLoading, isError } = useSupplierDetail(supplierId);

  if (isLoading) return <div className="text-sm text-zinc-500">{t("Loading")}</div>;
  if (isError || !supplier) return <div className="text-sm text-red-500">{t("NotFound")}</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{supplier.name}</h1>
        <div className="flex gap-2">
          <AuthorityCheck authority={["ADMIN"]}>
            <Link
              href={`/supplier/${supplier.id}/edit`}
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              {t("Edit")}
            </Link>
          </AuthorityCheck>
          <Link
            href="/supplier"
            className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            {t("Back")}
          </Link>
        </div>
      </div>

      <dl className="space-y-3 text-sm">
        <div className="flex gap-4">
          <dt className="w-24 shrink-0 font-medium text-zinc-500">{t("Fields.Code")}</dt>
          <dd className="font-mono">{supplier.code}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-24 shrink-0 font-medium text-zinc-500">{t("Fields.Email")}</dt>
          <dd>{supplier.contactEmail}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-24 shrink-0 font-medium text-zinc-500">{t("Fields.Status")}</dt>
          <dd>
            <span
              className={`rounded px-2 py-0.5 text-xs font-medium ${
                supplier.status === "ACTIVE"
                  ? "bg-green-100 text-green-700"
                  : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {tStatus(supplier.status)}
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}
