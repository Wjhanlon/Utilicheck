import { pgTable, uuid, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { cities } from "./cities";

export const alerts = pgTable("alerts", {
  id:          uuid("id").primaryKey().defaultRandom(),
  cityId:      uuid("city_id").references(() => cities.id).notNull(),
  email:       text("email").notNull(),
  utilityType: text("utility_type").notNull(),
  threshold:   text("threshold"),          // optional price threshold to trigger on
  active:      boolean("active").default(true),
  createdAt:   timestamp("created_at").defaultNow().notNull(),
});