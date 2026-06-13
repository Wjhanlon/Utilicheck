import { z } from "zod";
import { UTILITY_TYPES } from "./types";

export const RateSchema = z.object({
  cityId:      z.string().uuid(),
  providerId:  z.string().uuid(),
  utilityType: z.enum(UTILITY_TYPES),
  avgMonthly:  z.number().positive().optional(),
  unitRate:    z.number().positive().optional(),
  unitLabel:   z.string().optional(),
  resolution:  z.enum(["zip", "city", "metro", "state"]).default("city"),
  source:      z.string().optional(),
  expiresAt:   z.coerce.date(),
});

export type Rate = z.infer<typeof RateSchema>;