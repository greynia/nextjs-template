import { z } from "zod";

export const supplierSchema = z.object({
  code: z.string().min(1, { message: "CodeRequired" }),
  name: z.string().min(1, { message: "NameRequired" }),
  contactEmail: z
    .string()
    .min(1, { message: "EmailRequired" })
    .pipe(z.email({ message: "EmailInvalid" })),
});

export type SupplierFormValues = z.infer<typeof supplierSchema>;
