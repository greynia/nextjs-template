import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useToastStore } from "@/stores/toast-store";
import SupplierService from "../services/supplier.service";
import type { CreateSupplierRequest, UpdateSupplierRequest } from "../types/supplier";

export function useCreateSupplier() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const t = useTranslations("Supplier.Mutation");

  return useMutation({
    mutationFn: (data: CreateSupplierRequest) => SupplierService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["suppliers"] });
      useToastStore.getState().success(t("CreateSuccess"));
      router.push("/supplier");
    },
  });
}

export function useUpdateSupplier(id: number) {
  const queryClient = useQueryClient();
  const t = useTranslations("Supplier.Mutation");

  return useMutation({
    mutationFn: (data: UpdateSupplierRequest) => SupplierService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["suppliers"] });
      queryClient.invalidateQueries({ queryKey: ["suppliers", id] });
      useToastStore.getState().success(t("UpdateSuccess"));
    },
  });
}

export function useDeleteSupplier() {
  const queryClient = useQueryClient();
  const t = useTranslations("Supplier.Mutation");

  return useMutation({
    mutationFn: (id: number) => SupplierService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["suppliers"] });
      useToastStore.getState().success(t("DeleteSuccess"));
    },
  });
}
