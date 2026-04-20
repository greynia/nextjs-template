import ApiService from "@/lib/api-service";
import type { PageResponse } from "@/types/common";
import type {
  Supplier,
  SupplierListFilter,
  CreateSupplierRequest,
  UpdateSupplierRequest,
} from "../types/supplier";

const SupplierService = {
  list(params: SupplierListFilter): Promise<PageResponse<Supplier>> {
    return ApiService.fetchData({ url: "/suppliers", method: "GET", params });
  },

  getById(id: number): Promise<Supplier> {
    return ApiService.fetchData({ url: `/suppliers/${id}`, method: "GET" });
  },

  create(data: CreateSupplierRequest): Promise<Supplier> {
    return ApiService.fetchData({ url: "/suppliers", method: "POST", data });
  },

  update(id: number, data: UpdateSupplierRequest): Promise<Supplier> {
    return ApiService.fetchData({ url: `/suppliers/${id}`, method: "PATCH", data });
  },

  delete(id: number): Promise<void> {
    return ApiService.fetchData({ url: `/suppliers/${id}`, method: "DELETE" });
  },
};

export default SupplierService;
