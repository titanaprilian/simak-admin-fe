import { z } from "zod";

export const positionFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be at most 100 characters"),
  scopeType: z.enum(["FACULTY", "STUDY_PROGRAM"], {
    required_error: "Please select a scope type",
  }),
  isSingleSeat: z.boolean(),
});

export type PositionFormData = z.infer<typeof positionFormSchema>;
