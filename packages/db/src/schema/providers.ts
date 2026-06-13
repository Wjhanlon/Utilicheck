import { pgTable, uuid, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const providers = pgTable("providers", {
  id:           uuid("id").primaryKey().defaultRandom(),
  name:         text("name").notNull(),
  utilityType:  text("utility_type").notNull(),  // electric | gas | oil | internet | water | trash
  website:      text("website"),
  phone:        text("phone"),
  isNational:   boolean("is_national").default(false),
  createdAt:    timestamp("created_at").defaultNow().notNull(),
});