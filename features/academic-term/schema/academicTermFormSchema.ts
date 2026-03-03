import { z } from "zod";

export const academicTermFormSchema = z
  .object({
    academicYear: z
      .string()
      .min(4, "Academic year must be at least 4 characters"),
    termType: z.enum(["GANJIL", "GENAP"], {
      required_error: "Please select a term type",
    }),
    termOrder: z
      .union([
        z
          .string()
          .length(0)
          .transform(() => undefined),
        z.coerce.number().int().min(1),
      ])
      .optional(),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    isActive: z.boolean(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return new Date(data.startDate) < new Date(data.endDate);
      }
      return true;
    },
    {
      message: "End date must be after start date",
      path: ["endDate"],
    },
  );

export type AcademicTermFormData = z.infer<typeof academicTermFormSchema>;
export type AcademicTermFormInput = z.input<typeof academicTermFormSchema>;
export type AcademicTermFormOutput = z.infer<typeof academicTermFormSchema>;
