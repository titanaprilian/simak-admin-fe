import { z } from "zod";

export const studyProgramFormSchema = z.object({
  facultyId: z.string().min(1, "Faculty is required"),
  educationalProgramId: z.string().min(1, "Educational Program is required"),
  code: z
    .string()
    .min(1, "Code is required")
    .max(20, "Code must be at most 20 characters"),
  name: z
    .string()
    .min(1, "Name is required")
    .max(255, "Name must be at most 255 characters"),
  description: z
    .string()
    .max(255, "Description must be at most 255 characters")
    .optional(),
});

export type StudyProgramFormData = z.infer<typeof studyProgramFormSchema>;
