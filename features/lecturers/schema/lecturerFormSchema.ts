import { z } from "zod";

export const lecturerFormSchema = z.object({
  userId: z.string().min(1, "User account is required"),
  fullName: z
    .string()
    .min(1, "Full name is required")
    .max(255, "Full name must be at most 255 characters"),
  gender: z.enum(["MALE", "FEMALE"], {
    message: "Gender is required",
  }),
  studyProgramId: z.string().min(1, "Study program is required"),
  nidn: z
    .string()
    .max(50, "NIDN must be at most 50 characters")
    .optional()
    .or(z.literal("")),
  loginId: z.string().min(1, "Login ID is required").optional(),
  email: z.string().email("Invalid email address").optional(),
  password: z.string().min(6, "Password must be at least 6 characters").optional(),
  roleId: z.string().min(1, "Role is required").optional(),
  isActive: z.boolean().optional(),
});

export type LecturerFormData = z.infer<typeof lecturerFormSchema>;
