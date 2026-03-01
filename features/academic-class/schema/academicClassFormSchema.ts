import z from "zod";

export const academicClassFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  studyProgramId: z.string().min(1, "Study program is required"),
  enrollmentYear: z.number().min(2000, "Year must be 2000 or later"),
  capacity: z.number().min(1, "Capacity must be at least 1"),
  advisorLecturerId: z.string().optional(),
});

export type AcademicClassFormData = z.infer<typeof academicClassFormSchema>;
