import { z } from "zod";

export const studentFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
  birthYear: z.coerce.number().min(1900, "Invalid birth year").max(2010, "Invalid birth year"),
  cityBirth: z.string().min(1, "City of birth is required"),
  gender: z.enum(["male", "female"]),
  generation: z.coerce.number().min(2000, "Invalid generation").max(2030, "Invalid generation"),
  jenis: z.enum(["reguler", "reguler_transfer"]),
  kelas: z.string().min(1, "Class is required"),
  semester: z.coerce.number().min(1, "Invalid semester").max(14, "Invalid semester"),
  isActive: z.boolean(),
});

export type StudentFormData = z.infer<typeof studentFormSchema>;
