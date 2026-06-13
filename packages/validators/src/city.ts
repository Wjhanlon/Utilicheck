import { z } from "zod";

export const CitySearchSchema = z.object({
  q: z.string().min(2, "Enter at least 2 characters"),
});

export const CityParamsSchema = z.object({
  cityId: z.string().uuid(),
});

export type CitySearch = z.infer<typeof CitySearchSchema>;
export type CityParams = z.infer<typeof CityParamsSchema>;