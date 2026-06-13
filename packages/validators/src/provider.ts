import { z } from "zod";
import { UTILITY_TYPES } from "./types";

export const ProviderSchema = z.object({
  name:        z.string().min(1),
  utilityType: z.enum(UTILITY_TYPES),
  website:     z.string().url().optional(),
  phone:       z.string().optional(),
  isNational:  z.boolean().default(false),
});

export type Provider = z.infer<typeof ProviderSchema>;