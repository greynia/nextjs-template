import { delay, http, HttpResponse } from "msw";
import {
  getMockSuppliers,
  findMockSupplierById,
  addMockSupplier,
  updateMockSupplier,
  deleteMockSupplier,
} from "@/mocks/data/suppliers";
import type { CreateSupplierRequest, SupplierListFilter } from "@/features/supplier/types/supplier";
import { mockErrorBody } from "./utils";

export const supplierHandlers = [
  http.get("/api/suppliers", async ({ request }) => {
    await delay(200);
    const url = new URL(request.url);
    const keyword = url.searchParams.get("keyword")?.toLowerCase();
    const status = url.searchParams.get("status");
    const page = Number(url.searchParams.get("page")) || 1;
    const pageSize = Number(url.searchParams.get("pageSize")) || 20;

    let items = getMockSuppliers();

    if (keyword) {
      items = items.filter(
        (s) =>
          s.name.toLowerCase().includes(keyword) ||
          s.code.toLowerCase().includes(keyword)
      );
    }
    if (status) {
      items = items.filter((s) => s.status === status);
    }

    const totalCount = items.length;
    const totalPages = Math.ceil(totalCount / pageSize);
    const paged = items.slice((page - 1) * pageSize, page * pageSize);

    return HttpResponse.json({
      items: paged,
      currentPage: page,
      totalCount,
      pageSize,
      totalPages,
    });
  }),

  http.get("/api/suppliers/:id", async ({ params }) => {
    await delay(150);
    const id = Number(params.id);
    const supplier = findMockSupplierById(id);

    if (!supplier) {
      return HttpResponse.json(
        mockErrorBody("RESOURCE_NOT_FOUND", "Supplier not found"),
        { status: 404 }
      );
    }

    return HttpResponse.json(supplier);
  }),

  http.post("/api/suppliers", async ({ request }) => {
    await delay(300);
    const data = (await request.json()) as CreateSupplierRequest;
    const supplier = addMockSupplier(data);
    return HttpResponse.json(supplier, { status: 201 });
  }),

  http.patch("/api/suppliers/:id", async ({ params, request }) => {
    await delay(250);
    const id = Number(params.id);
    const data = await request.json();
    const updated = updateMockSupplier(id, data as Partial<CreateSupplierRequest>);

    if (!updated) {
      return HttpResponse.json(
        mockErrorBody("RESOURCE_NOT_FOUND", "Supplier not found"),
        { status: 404 }
      );
    }

    return HttpResponse.json(updated);
  }),

  http.delete("/api/suppliers/:id", async ({ params }) => {
    await delay(200);
    const id = Number(params.id);
    const deleted = deleteMockSupplier(id);

    if (!deleted) {
      return HttpResponse.json(
        mockErrorBody("RESOURCE_NOT_FOUND", "Supplier not found"),
        { status: 404 }
      );
    }

    return new HttpResponse(null, { status: 204 });
  }),
];
