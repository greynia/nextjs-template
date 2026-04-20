import { useQuery } from "@tanstack/react-query";
import SupplierService from "../services/supplier.service";

export function useSupplierDetail(id: number) {
  return useQuery({
    queryKey: ["suppliers", id],
    queryFn: () => SupplierService.getById(id),
    enabled: id > 0,
  });
}
