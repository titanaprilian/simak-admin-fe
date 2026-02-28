import { z } from "zod";

export const studentFormSchema = z.object({
  loginId: z.string().min(8, "NIM must be more than 8 characters"),
  password: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
  birthYear: z.coerce.number().min(1900, "Invalid birth year").max(2010, "Invalid birth year"),
  cityBirth: z.string().min(1, "City of birth is required"),
  gender: z.enum(["male", "female"]),
  generation: z.coerce.number().min(2000, "Invalid generation").max(2100, "Invalid generation"),
  yearOfEntry: z.coerce.number().min(2000, "Invalid year of entry").max(2100, "Invalid year of entry"),
  jenis: z.enum(["reguler", "reguler_transfer"]),
  kelas: z.string().min(1, "Class is required"),
  semester: z.coerce.number().min(1, "Invalid semester").max(14, "Invalid semester"),
  roleId: z.string().min(1, "Role is required"),
  studyProgramId: z.string().min(1, "Study program is required"),
  isActive: z.boolean(),
});

export type StudentFormData = z.infer<typeof studentFormSchema>;
