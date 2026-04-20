"use client";

import { use, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { SupplierForm, supplierToFormValues } from "@/features/supplier/components/SupplierForm";
import { useSupplierDetail } from "@/features/supplier/hooks/useSupplierDetail";
import { useUpdateSupplier } from "@/features/supplier/hooks/useSupplierMutation";
import { useAuthority } from "@/hooks/useAuthority";
import { useAuthStore } from "@/stores/auth-store";
import type { SupplierFormValues } from "@/features/supplier/validations/supplier.schema";

export default function SupplierEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = useTranslations("Supplier.Form");
  const { id } = use(params);
  const supplierId = Number(id);
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const canManage = useAuthority(["ADMIN"]);

  const { data: supplier, isLoading } = useSupplierDetail(supplierId);
  const updateMutation = useUpdateSupplier(supplierId);

  // Only redirect after user is loaded — gates against redirect firing before /me resolves.
  useEffect(() => {
    if (user && !canManage) router.replace(`/supplier/${supplierId}`);
  }, [user, canManage, router, supplierId]);

  if (!user || !canManage) return null;
  if (isLoading) return <div className="text-sm text-zinc-500">{t("Loading")}</div>;
  if (!supplier) return <div className="text-sm text-red-500">{t("NotFound")}</div>;

  const handleSubmit = async (values: SupplierFormValues) => {
    await updateMutation.mutateAsync(values);
    router.push(`/supplier/${supplierId}`);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">
        {t("TitleEdit", { name: supplier.name })}
      </h1>
      <SupplierForm
        defaultValues={supplierToFormValues(supplier)}
        onSubmit={handleSubmit}
        isSubmitting={updateMutation.isPending}
      />
    </div>
  );
}
