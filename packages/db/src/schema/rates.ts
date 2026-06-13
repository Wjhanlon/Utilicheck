import { pgTable, uuid, text, real, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { cities } from "./cities";
import { providers } from "./providers";

export const resolutionEnum = pgEnum("resolution", ["zip", "city", "metro", "state"]);

export const rates = pgTable("rates", {
  id:           uuid("id").primaryKey().defaultRandom(),
  cityId:       uuid("city_id").references(() => cities.id).notNull(),
  providerId:   uuid("provider_id").references(() => providers.id).notNull(),
  utilityType:  text("utility_type").notNull(),
  avgMonthly:   real("avg_monthly"),
  unitRate:     real("unit_rate"),
  unitLabel:    text("unit_label"),        // e.g. "per kWh", "per therm"
  resolution:   resolutionEnum("resolution").default("city"),
  source:       text("source"),            // "EIA" | "FCC" | "manual"
  fetchedAt:    timestamp("fetched_at").defaultNow().notNull(),
  expiresAt:    timestamp("expires_at").notNull(),
});