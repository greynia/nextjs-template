"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useSupplierList } from "../hooks/useSupplierList";
import { useDeleteSupplier } from "../hooks/useSupplierMutation";
import { AuthorityCheck } from "@/components/auth/AuthorityCheck";
import type { SupplierStatus } from "../types/supplier";

export function SupplierList() {
  const t = useTranslations("Supplier.List");
  const tStatus = useTranslations("Supplier.Status");
  const { data, isLoading, isError, filter, setFilter } = useSupplierList();
  const deleteMutation = useDeleteSupplier();

  if (isLoading) return <div className="text-sm text-zinc-500">{t("Loading")}</div>;
  if (isError) return <div className="text-sm text-red-500">{t("Error")}</div>;

  const suppliers = data?.items ?? [];

  return (
    <div className="space-y-4">
      {/* filter bar */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder={t("SearchPlaceholder")}
          defaultValue={filter.keyword}
          onBlur={(e) => setFilter({ keyword: e.target.value })}
          className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
        <select
          value={filter.status ?? ""}
          onChange={(e) =>
            setFilter({ status: (e.target.value as SupplierStatus) || undefined })
          }
          className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        >
          <option value="">{t("StatusAll")}</option>
          <option value="ACTIVE">{tStatus("ACTIVE")}</option>
          <option value="INACTIVE">{tStatus("INACTIVE")}</option>
        </select>

        <AuthorityCheck authority={["ADMIN"]}>
          <Link
            href="/supplier/new"
            className="ml-auto rounded-md bg-zinc-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            {t("New")}
          </Link>
        </AuthorityCheck>
      </div>

      {/* table */}
      {suppliers.length === 0 ? (
        <p className="text-sm text-zinc-400">{t("Empty")}</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-left text-zinc-500">
              <th className="py-2 pr-4 font-medium">{t("Table.Code")}</th>
              <th className="py-2 pr-4 font-medium">{t("Table.Name")}</th>
              <th className="py-2 pr-4 font-medium">{t("Table.Email")}</th>
              <th className="py-2 pr-4 font-medium">{t("Table.Status")}</th>
              <th className="py-2 font-medium">{t("Table.Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr key={s.id} className="border-b border-zinc-100">
                <td className="py-2 pr-4 font-mono">{s.code}</td>
                <td className="py-2 pr-4">
                  <Link href={`/supplier/${s.id}`} className="text-zinc-900 hover:underline">
                    {s.name}
                  </Link>
                </td>
                <td className="py-2 pr-4 text-zinc-500">{s.contactEmail}</td>
                <td className="py-2 pr-4">
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-medium ${
                      s.status === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {tStatus(s.status)}
                  </span>
                </td>
                <td className="py-2 space-x-2">
                  <AuthorityCheck authority={["ADMIN"]}>
                    <Link
                      href={`/supplier/${s.id}/edit`}
                      className="text-xs text-zinc-600 hover:underline"
                    >
                      {t("Table.Edit")}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(t("DeleteConfirm"))) {
                          deleteMutation.mutate(s.id);
                        }
                      }}
                      className="text-xs text-red-500 hover:underline"
                    >
                      {t("Table.Delete")}
                    </button>
                  </AuthorityCheck>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex items-center gap-2 text-sm">
          <button
            type="button"
            disabled={filter.page === 1}
            onClick={() => setFilter({ page: (filter.page ?? 1) - 1 })}
            className="rounded border border-zinc-300 px-3 py-1 disabled:opacity-40"
          >
            {t("Pagination.Prev")}
          </button>
          <span className="text-zinc-500">
            {filter.page} / {data.totalPages}
          </span>
          <button
            type="button"
            disabled={filter.page === data.totalPages}
            onClick={() => setFilter({ page: (filter.page ?? 1) + 1 })}
            className="rounded border border-zinc-300 px-3 py-1 disabled:opacity-40"
          >
            {t("Pagination.Next")}
          </button>
        </div>
      )}
    </div>
  );
}
