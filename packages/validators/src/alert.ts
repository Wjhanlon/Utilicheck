import { z } from "zod";
import { UTILITY_TYPES } from "./types";

export const AlertSchema = z.object({
  cityId:      z.string().uuid(),
  email:       z.string().email(),
  utilityType: z.enum(UTILITY_TYPES),
  threshold:   z.string().optional(),
});

export type Alert = z.infer<typeof AlertSchema>;