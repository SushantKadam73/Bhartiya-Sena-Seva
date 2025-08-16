import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const schemes = pgTable("schemes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  shortName: text("short_name").notNull(),
  description: text("description").notNull(),
  longDescription: text("long_description").notNull(),
  establishedYear: integer("established_year").notNull(),
  chairperson: text("chairperson"),
  fundBalance: text("fund_balance"),
  maxDonation: text("max_donation"),
  beneficiaries: integer("beneficiaries"),
  contributors: integer("contributors"),
  isActive: boolean("is_active").default(true),
  officialWebsite: text("official_website").notNull(),
  features: jsonb("features").$type<string[]>().default([]),
  category: text("category").notNull(), // welfare, education, medical, memorial
  gradientColors: text("gradient_colors").notNull(), // for card styling
  iconName: text("icon_name").notNull(), // for FontAwesome icons
});

export const schemeDetails = pgTable("scheme_details", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  schemeId: varchar("scheme_id").references(() => schemes.id).notNull(),
  inceptionStory: text("inception_story").notNull(),
  keyMilestones: jsonb("key_milestones").$type<Array<{year: number, event: string}>>().default([]),
  eligibilityCriteria: jsonb("eligibility_criteria").$type<string[]>().default([]),
  applicationProcess: text("application_process").notNull(),
  fundUtilization: jsonb("fund_utilization").$type<Array<{category: string, percentage: number}>>().default([]),
  impactMetrics: jsonb("impact_metrics").$type<Array<{metric: string, value: string}>>().default([]),
  funFacts: jsonb("fun_facts").$type<string[]>().default([]),
});

export const insertSchemeSchema = createInsertSchema(schemes).omit({
  id: true,
});

export const insertSchemeDetailsSchema = createInsertSchema(schemeDetails).omit({
  id: true,
});

export type InsertScheme = z.infer<typeof insertSchemeSchema>;
export type Scheme = typeof schemes.$inferSelect;
export type InsertSchemeDetails = z.infer<typeof insertSchemeDetailsSchema>;
export type SchemeDetails = typeof schemeDetails.$inferSelect;
