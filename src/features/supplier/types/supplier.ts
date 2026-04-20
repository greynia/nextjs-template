export type SupplierStatus = "ACTIVE" | "INACTIVE";

export interface Supplier {
  id: number;
  code: string;
  name: string;
  contactEmail: string;
  status: SupplierStatus;
  createdAt: string;
  updatedAt: string;
  createdBy: { id: number; name: string } | null;
}

export interface SupplierListFilter {
  keyword?: string;
  status?: SupplierStatus;
  page?: number;
  pageSize?: number;
}

export interface CreateSupplierRequest {
  code: string;
  name: string;
  contactEmail: string;
}

export type UpdateSupplierRequest = CreateSupplierRequest;
