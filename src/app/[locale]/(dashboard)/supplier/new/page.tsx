"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { SupplierForm } from "@/features/supplier/components/SupplierForm";
import { useCreateSupplier } from "@/features/supplier/hooks/useSupplierMutation";
import { useAuthority } from "@/hooks/useAuthority";
import { useAuthStore } from "@/stores/auth-store";
import { useRouter } from "@/i18n/navigation";
import type { SupplierFormValues } from "@/features/supplier/validations/supplier.schema";

export default function SupplierNewPage() {
  const t = useTranslations("Supplier.Form");
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const canManage = useAuthority(["ADMIN"]);
  const createMutation = useCreateSupplier();

  // Only redirect after user is loaded — gates against redirect firing before /me resolves.
  useEffect(() => {
    if (user && !canManage) router.replace("/supplier");
  }, [user, canManage, router]);

  if (!user || !canManage) return null;

  const handleSubmit = async (values: SupplierFormValues) => {
    await createMutation.mutateAsync(values);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{t("TitleNew")}</h1>
      <SupplierForm onSubmit={handleSubmit} isSubmitting={createMutation.isPending} />
    </div>
  );
}
