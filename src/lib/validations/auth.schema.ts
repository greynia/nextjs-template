import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "EmailRequired" })
    .pipe(z.email({ message: "EmailInvalid" })),
  password: z
    .string()
    .min(1, { message: "PasswordRequired" })
    .min(8, { message: "PasswordTooShort" }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
