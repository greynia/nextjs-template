"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import SupplierService from "../services/supplier.service";
import type { SupplierListFilter, SupplierStatus } from "../types/supplier";

export function useSupplierList() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const filter: SupplierListFilter = {
    keyword: searchParams.get("keyword") ?? undefined,
    status: (searchParams.get("status") as SupplierStatus) ?? undefined,
    page: Number(searchParams.get("page")) || 1,
    pageSize: 20,
  };

  const query = useQuery({
    queryKey: ["suppliers", filter],
    queryFn: () => SupplierService.list(filter),
  });

  const setFilter = (updates: Partial<SupplierListFilter>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value == null || value === "") {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    // reset page when filter changes
    if ("keyword" in updates || "status" in updates) {
      params.delete("page");
    }

    router.replace(`${pathname}?${params.toString()}`);
  };

  return { ...query, filter, setFilter };
}
