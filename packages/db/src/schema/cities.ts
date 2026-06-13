import { pgTable, uuid, text, real, timestamp, integer } from "drizzle-orm/pg-core";

export const cities = pgTable("cities", {
  id:          uuid("id").primaryKey().defaultRandom(),
  name:        text("name").notNull(),
  state:       text("state").notNull(),
  zip:         text("zip"),
  county:      text("county"),
  lat:         real("lat"),
  lng:         real("lng"),
  population:  integer("population"),
  createdAt:   timestamp("created_at").defaultNow().notNull(),
});