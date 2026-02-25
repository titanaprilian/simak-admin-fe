import { z } from "zod";

export const facultyFormSchema = z.object({
  code: z.string().min(1, "Code is required").max(20, "Code must be at most 20 characters"),
  name: z.string().min(1, "Name is required").max(255, "Name must be at most 255 characters"),
  description: z.string().max(500, "Description must be at most 500 characters").optional(),
});

export type FacultyFormData = z.infer<typeof facultyFormSchema>;
