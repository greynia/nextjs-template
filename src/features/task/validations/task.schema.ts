import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(1, { message: "TitleRequired" }).max(200, { message: "TitleTooLong" }),
  description: z.string().max(5000, { message: "DescriptionTooLong" }).optional(),
  assigneeId: z.number().optional(),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
