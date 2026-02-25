import { z } from "zod";

export const loginFormSchema = z.object({
  loginId: z.string(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type LoginFormData = z.infer<typeof loginFormSchema>;
