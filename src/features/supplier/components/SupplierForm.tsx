"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { applyApiFieldErrors } from "@/lib/api-error";
import { supplierSchema, type SupplierFormValues } from "../validations/supplier.schema";
import type { Supplier } from "../types/supplier";

interface SupplierFormProps {
  defaultValues?: Partial<SupplierFormValues>;
  onSubmit: (values: SupplierFormValues) => Promise<void>;
  isSubmitting?: boolean;
}

export function SupplierForm({
  defaultValues,
  onSubmit,
  isSubmitting = false,
}: SupplierFormProps) {
  const t = useTranslations("Supplier.Form");
  const tErrors = useTranslations("Supplier.Form.Errors");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isDirty },
  } = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema),
    defaultValues: { code: "", name: "", contactEmail: "", ...defaultValues },
  });

  const handleFormSubmit = handleSubmit(async (values) => {
    try {
      await onSubmit(values);
    } catch (error) {
      applyApiFieldErrors(error, setError);
    }
  });

  // dirty form policy: warn before browser-level navigation
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  const handleCancel = () => {
    if (isDirty && !confirm(t("DirtyConfirm"))) return;
    router.push("/supplier");
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4 max-w-md">
      <div>
        <label htmlFor="code" className="block text-sm font-medium text-zinc-700">
          {t("Fields.Code")}
        </label>
        <input
          id="code"
          {...register("code")}
          className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
        {errors.code?.message && (
          <p className="mt-1 text-xs text-red-600">
            {errors.code.type === "server"
              ? errors.code.message
              : tErrors(errors.code.message as Parameters<typeof tErrors>[0])}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-zinc-700">
          {t("Fields.Name")}
        </label>
        <input
          id="name"
          {...register("name")}
          className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
        {errors.name?.message && (
          <p className="mt-1 text-xs text-red-600">
            {errors.name.type === "server"
              ? errors.name.message
              : tErrors(errors.name.message as Parameters<typeof tErrors>[0])}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contactEmail" className="block text-sm font-medium text-zinc-700">
          {t("Fields.Email")}
        </label>
        <input
          id="contactEmail"
          type="email"
          {...register("contactEmail")}
          className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
        {errors.contactEmail?.message && (
          <p className="mt-1 text-xs text-red-600">
            {errors.contactEmail.type === "server"
              ? errors.contactEmail.message
              : tErrors(errors.contactEmail.message as Parameters<typeof tErrors>[0])}
          </p>
        )}
      </div>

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
          onClick={handleCancel}
          className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          {t("Cancel")}
        </button>
      </div>
    </form>
  );
}

export function supplierToFormValues(supplier: Supplier): SupplierFormValues {
  return {
    code: supplier.code,
    name: supplier.name,
    contactEmail: supplier.contactEmail,
  };
}
