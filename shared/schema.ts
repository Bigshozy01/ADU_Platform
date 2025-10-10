import { sql } from "drizzle-orm";
import { relations } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  integer,
  timestamp,
  decimal,
  index,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  userType: varchar("user_type").notNull().default("homeowner"), // 'homeowner' or 'builder'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Builder profiles
export const builders = pgTable("builders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  companyName: varchar("company_name").notNull(),
  licenseNumber: varchar("license_number").notNull(),
  location: varchar("location").notNull(),
  zipCode: varchar("zip_code").notNull(),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  reviewCount: integer("review_count").default(0),
  projectCount: integer("project_count").default(0),
  avgCost: varchar("avg_cost").notNull(),
  verified: integer("verified").default(1), // 1 for true, 0 for false
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertBuilderSchema = createInsertSchema(builders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertBuilder = z.infer<typeof insertBuilderSchema>;
export type Builder = typeof builders.$inferSelect;

// ADU Plans
export const aduPlans = pgTable("adu_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  type: varchar("type").notNull(), // 'studio', '1bed', '2bed'
  bedrooms: integer("bedrooms").notNull(),
  sqft: integer("sqft").notNull(),
  basePriceMin: integer("base_price_min").notNull(),
  basePriceMax: integer("base_price_max").notNull(),
  imageUrl: text("image_url").notNull(),
  floorPlanUrl: text("floor_plan_url"),
  style: varchar("style").notNull(), // 'Modern', 'Traditional', 'Contemporary', etc.
  description: text("description"),
  timeline: varchar("timeline"), // e.g., "6-8 months"
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertAduPlanSchema = createInsertSchema(aduPlans).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAduPlan = z.infer<typeof insertAduPlanSchema>;
export type AduPlan = typeof aduPlans.$inferSelect;

// Feasibility Checks
export const feasibilityStatusEnum = pgEnum("feasibility_status", ["yes", "no", "maybe"]);

export const feasibilityChecks = pgTable("feasibility_checks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  address: text("address").notNull(),
  lotSize: integer("lot_size"),
  zoningType: varchar("zoning_type"),
  maxADUSize: integer("max_adu_size"),
  bedrooms: varchar("bedrooms"),
  setbackFront: integer("setback_front"),
  setbackRear: integer("setback_rear"),
  setbackSide: integer("setback_side"),
  status: feasibilityStatusEnum("status").notNull(),
  attomData: jsonb("attom_data"), // Store raw ATTOM API response
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFeasibilityCheckSchema = createInsertSchema(feasibilityChecks).omit({
  id: true,
  createdAt: true,
});

export type InsertFeasibilityCheck = z.infer<typeof insertFeasibilityCheckSchema>;
export type FeasibilityCheck = typeof feasibilityChecks.$inferSelect;

// Quotes
export const quotes = pgTable("quotes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  planId: varchar("plan_id").notNull().references(() => aduPlans.id),
  feasibilityCheckId: varchar("feasibility_check_id").references(() => feasibilityChecks.id),
  address: text("address").notNull(),
  planCost: integer("plan_cost").notNull(),
  sitePrep: integer("site_prep").notNull(),
  permits: integer("permits").notNull(),
  design: integer("design").notNull(),
  subtotal: integer("subtotal").notNull(),
  tax: integer("tax").notNull(),
  total: integer("total").notNull(),
  depositAmount: integer("deposit_amount").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertQuoteSchema = createInsertSchema(quotes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertQuote = z.infer<typeof insertQuoteSchema>;
export type Quote = typeof quotes.$inferSelect;

// Payments
export const paymentStatusEnum = pgEnum("payment_status", ["pending", "completed", "failed", "refunded"]);
export const paymentMethodEnum = pgEnum("payment_method", ["card", "ach"]);

export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  quoteId: varchar("quote_id").notNull().references(() => quotes.id),
  amount: integer("amount").notNull(),
  method: paymentMethodEnum("method").notNull(),
  status: paymentStatusEnum("status").notNull().default("pending"),
  stripePaymentIntentId: varchar("stripe_payment_intent_id"),
  receiptUrl: text("receipt_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type Payment = typeof payments.$inferSelect;

// Workflow Progress Tracking
export const workflowStepEnum = pgEnum("workflow_step", [
  "property_analysis",
  "review_results",
  "select_plan",
  "get_quote",
  "pay_deposit",
  "connect_builder",
  "completed",
]);

export const userWorkflows = pgTable("user_workflows", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id).unique(),
  currentStep: workflowStepEnum("current_step").notNull().default("property_analysis"),
  feasibilityCheckId: varchar("feasibility_check_id").references(() => feasibilityChecks.id),
  selectedPlanId: varchar("selected_plan_id").references(() => aduPlans.id),
  quoteId: varchar("quote_id").references(() => quotes.id),
  completedSteps: jsonb("completed_steps").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserWorkflowSchema = createInsertSchema(userWorkflows).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUserWorkflow = z.infer<typeof insertUserWorkflowSchema>;
export type UserWorkflow = typeof userWorkflows.$inferSelect;

// Projects (connects homeowners to builders)
export const projectStatusEnum = pgEnum("project_status", [
  "pending",
  "matched",
  "in_progress",
  "completed",
  "cancelled",
]);

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  builderId: varchar("builder_id").references(() => builders.id),
  quoteId: varchar("quote_id").notNull().references(() => quotes.id),
  paymentId: varchar("payment_id").references(() => payments.id),
  status: projectStatusEnum("status").notNull().default("pending"),
  address: text("address").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  feasibilityChecks: many(feasibilityChecks),
  quotes: many(quotes),
  payments: many(payments),
  projects: many(projects),
}));

export const buildersRelations = relations(builders, ({ one, many }) => ({
  user: one(users, {
    fields: [builders.userId],
    references: [users.id],
  }),
  projects: many(projects),
}));

export const aduPlansRelations = relations(aduPlans, ({ many }) => ({
  quotes: many(quotes),
}));

export const feasibilityChecksRelations = relations(feasibilityChecks, ({ one, many }) => ({
  user: one(users, {
    fields: [feasibilityChecks.userId],
    references: [users.id],
  }),
  quotes: many(quotes),
}));

export const quotesRelations = relations(quotes, ({ one, many }) => ({
  user: one(users, {
    fields: [quotes.userId],
    references: [users.id],
  }),
  plan: one(aduPlans, {
    fields: [quotes.planId],
    references: [aduPlans.id],
  }),
  feasibilityCheck: one(feasibilityChecks, {
    fields: [quotes.feasibilityCheckId],
    references: [feasibilityChecks.id],
  }),
  payments: many(payments),
  projects: many(projects),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  user: one(users, {
    fields: [payments.userId],
    references: [users.id],
  }),
  quote: one(quotes, {
    fields: [payments.quoteId],
    references: [quotes.id],
  }),
}));

export const projectsRelations = relations(projects, ({ one }) => ({
  user: one(users, {
    fields: [projects.userId],
    references: [users.id],
  }),
  builder: one(builders, {
    fields: [projects.builderId],
    references: [builders.id],
  }),
  quote: one(quotes, {
    fields: [projects.quoteId],
    references: [quotes.id],
  }),
  payment: one(payments, {
    fields: [projects.paymentId],
    references: [payments.id],
  }),
}));
