import { z } from "zod";

export const userFormSchema = z.object({
  loginId: z.string().min(8, "NIK must be more than 8 words"),
  email: z.string().email("Invalid email address"),
  password: z.string().optional(),
  roleId: z.string().min(1, "Please select a role"),
  status: z.enum(["active", "inactive"]),
});

export type UserFormData = z.infer<typeof userFormSchema>;
