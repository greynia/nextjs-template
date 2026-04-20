import type { Supplier } from "@/features/supplier/types/supplier";

export const MOCK_SUPPLIERS: Supplier[] = [
  {
    id: 1,
    code: "SUP-001",
    name: "台灣材料有限公司",
    contactEmail: "contact@twmaterial.com",
    status: "ACTIVE",
    createdAt: "2024-01-10T08:00:00Z",
  },
  {
    id: 2,
    code: "SUP-002",
    name: "全球零件股份有限公司",
    contactEmail: "info@globalparts.com",
    status: "ACTIVE",
    createdAt: "2024-02-15T08:00:00Z",
  },
  {
    id: 3,
    code: "SUP-003",
    name: "亞太供應鏈有限公司",
    contactEmail: "sales@apsc.com",
    status: "INACTIVE",
    createdAt: "2024-03-01T08:00:00Z",
  },
];

let nextId = MOCK_SUPPLIERS.length + 1;

export function getMockSuppliers(): Supplier[] {
  return [...MOCK_SUPPLIERS];
}

export function findMockSupplierById(id: number): Supplier | undefined {
  return MOCK_SUPPLIERS.find((s) => s.id === id);
}

export function addMockSupplier(data: Omit<Supplier, "id" | "createdAt" | "status">): Supplier {
  const supplier: Supplier = {
    ...data,
    id: nextId++,
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
  };
  MOCK_SUPPLIERS.push(supplier);
  return supplier;
}

export function updateMockSupplier(
  id: number,
  data: Partial<Omit<Supplier, "id" | "createdAt">>
): Supplier | undefined {
  const index = MOCK_SUPPLIERS.findIndex((s) => s.id === id);
  if (index === -1) return undefined;
  MOCK_SUPPLIERS[index] = { ...MOCK_SUPPLIERS[index], ...data };
  return MOCK_SUPPLIERS[index];
}

export function deleteMockSupplier(id: number): boolean {
  const index = MOCK_SUPPLIERS.findIndex((s) => s.id === id);
  if (index === -1) return false;
  MOCK_SUPPLIERS.splice(index, 1);
  return true;
}
