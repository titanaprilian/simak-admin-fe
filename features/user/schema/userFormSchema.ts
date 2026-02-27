import { z } from "zod";

export const userFormSchema = z.object({
  accountType: z.enum(["admin", "dosen"]),
  loginId: z.string().min(8, "NIK must be more than 8 words"),
  email: z.string().email("Invalid email address"),
  password: z.string().optional(),
  roleId: z.string().min(1, "Please select a role"),
  status: z.enum(["active", "inactive"]),
  lecturerFullName: z.string().optional(),
  lecturerGender: z.enum(["MALE", "FEMALE"]).optional(),
  lecturerStudyProgramId: z.string().optional(),
  lecturerNidn: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.accountType !== "dosen") return;

  if (!data.lecturerFullName?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["lecturerFullName"],
      message: "Lecturer full name is required",
    });
  }

  if (!data.lecturerGender) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["lecturerGender"],
      message: "Lecturer gender is required",
    });
  }

  if (!data.lecturerStudyProgramId) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["lecturerStudyProgramId"],
      message: "Study program is required",
    });
  }
});

export type UserFormData = z.infer<typeof userFormSchema>;
