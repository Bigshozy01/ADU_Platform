import {
  users,
  builders,
  aduPlans,
  feasibilityChecks,
  quotes,
  payments,
  projects,
  userWorkflows,
  type User,
  type UpsertUser,
  type Builder,
  type InsertBuilder,
  type AduPlan,
  type InsertAduPlan,
  type FeasibilityCheck,
  type InsertFeasibilityCheck,
  type Quote,
  type InsertQuote,
  type Payment,
  type InsertPayment,
  type Project,
  type InsertProject,
  type UserWorkflow,
  type InsertUserWorkflow,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Builder operations
  getBuilder(id: string): Promise<Builder | undefined>;
  getBuilderByUserId(userId: string): Promise<Builder | undefined>;
  createBuilder(builder: InsertBuilder): Promise<Builder>;
  getBuildersByZipCode(zipCode: string): Promise<Builder[]>;

  // ADU Plan operations
  getAduPlan(id: string): Promise<AduPlan | undefined>;
  getAllAduPlans(): Promise<AduPlan[]>;
  createAduPlan(plan: InsertAduPlan): Promise<AduPlan>;

  // Feasibility Check operations
  getFeasibilityCheck(id: string): Promise<FeasibilityCheck | undefined>;
  createFeasibilityCheck(check: InsertFeasibilityCheck): Promise<FeasibilityCheck>;
  getUserFeasibilityChecks(userId: string): Promise<FeasibilityCheck[]>;

  // Quote operations
  getQuote(id: string): Promise<Quote | undefined>;
  createQuote(quote: InsertQuote): Promise<Quote>;
  getUserQuotes(userId: string): Promise<Quote[]>;

  // Payment operations
  getPayment(id: string): Promise<Payment | undefined>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePaymentStatus(id: string, status: string, receiptUrl?: string): Promise<Payment>;
  updatePaymentStatusByStripeId(stripePaymentIntentId: string, status: string, receiptUrl?: string): Promise<Payment | undefined>;

  // Project operations
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  getUserProjects(userId: string): Promise<Project[]>;
  updateProjectBuilder(projectId: string, builderId: string): Promise<Project>;

  // Workflow operations
  getUserWorkflow(userId: string): Promise<UserWorkflow | undefined>;
  createWorkflow(workflow: InsertUserWorkflow): Promise<UserWorkflow>;
  updateWorkflowStep(userId: string, step: string): Promise<UserWorkflow>;
  updateWorkflowFeasibility(userId: string, feasibilityCheckId: string): Promise<UserWorkflow>;
  updateWorkflowPlan(userId: string, planId: string): Promise<UserWorkflow>;
  updateWorkflowQuote(userId: string, quoteId: string): Promise<UserWorkflow>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Builder operations
  async getBuilder(id: string): Promise<Builder | undefined> {
    const [builder] = await db.select().from(builders).where(eq(builders.id, id));
    return builder;
  }

  async getBuilderByUserId(userId: string): Promise<Builder | undefined> {
    const [builder] = await db.select().from(builders).where(eq(builders.userId, userId));
    return builder;
  }

  async createBuilder(builderData: InsertBuilder): Promise<Builder> {
    const [builder] = await db.insert(builders).values(builderData).returning();
    return builder;
  }

  async getBuildersByZipCode(zipCode: string): Promise<Builder[]> {
    return await db.select().from(builders).where(eq(builders.zipCode, zipCode));
  }

  // ADU Plan operations
  async getAduPlan(id: string): Promise<AduPlan | undefined> {
    const [plan] = await db.select().from(aduPlans).where(eq(aduPlans.id, id));
    return plan;
  }

  async getAllAduPlans(): Promise<AduPlan[]> {
    return await db.select().from(aduPlans);
  }

  async createAduPlan(planData: InsertAduPlan): Promise<AduPlan> {
    const [plan] = await db.insert(aduPlans).values(planData).returning();
    return plan;
  }

  // Feasibility Check operations
  async getFeasibilityCheck(id: string): Promise<FeasibilityCheck | undefined> {
    const [check] = await db.select().from(feasibilityChecks).where(eq(feasibilityChecks.id, id));
    return check;
  }

  async createFeasibilityCheck(checkData: InsertFeasibilityCheck): Promise<FeasibilityCheck> {
    const [check] = await db.insert(feasibilityChecks).values(checkData).returning();
    return check;
  }

  async getUserFeasibilityChecks(userId: string): Promise<FeasibilityCheck[]> {
    return await db.select().from(feasibilityChecks).where(eq(feasibilityChecks.userId, userId));
  }

  // Quote operations
  async getQuote(id: string): Promise<Quote | undefined> {
    const [quote] = await db.select().from(quotes).where(eq(quotes.id, id));
    return quote;
  }

  async createQuote(quoteData: InsertQuote): Promise<Quote> {
    const [quote] = await db.insert(quotes).values(quoteData).returning();
    return quote;
  }

  async getUserQuotes(userId: string): Promise<Quote[]> {
    return await db.select().from(quotes).where(eq(quotes.userId, userId));
  }

  // Payment operations
  async getPayment(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment;
  }

  async createPayment(paymentData: InsertPayment): Promise<Payment> {
    const [payment] = await db.insert(payments).values(paymentData).returning();
    return payment;
  }

  async updatePaymentStatus(id: string, status: string, receiptUrl?: string): Promise<Payment> {
    const updateData: any = { status, updatedAt: new Date() };
    if (receiptUrl) {
      updateData.receiptUrl = receiptUrl;
    }
    const [payment] = await db
      .update(payments)
      .set(updateData)
      .where(eq(payments.id, id))
      .returning();
    return payment;
  }

  async updatePaymentStatusByStripeId(stripePaymentIntentId: string, status: string, receiptUrl?: string): Promise<Payment | undefined> {
    const updateData: any = { status, updatedAt: new Date() };
    if (receiptUrl) {
      updateData.receiptUrl = receiptUrl;
    }
    const [payment] = await db
      .update(payments)
      .set(updateData)
      .where(eq(payments.stripePaymentIntentId, stripePaymentIntentId))
      .returning();
    return payment;
  }

  // Project operations
  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async createProject(projectData: InsertProject): Promise<Project> {
    const [project] = await db.insert(projects).values(projectData).returning();
    return project;
  }

  async getUserProjects(userId: string): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.userId, userId));
  }

  async updateProjectBuilder(projectId: string, builderId: string): Promise<Project> {
    const [project] = await db
      .update(projects)
      .set({ builderId, status: "matched", updatedAt: new Date() })
      .where(eq(projects.id, projectId))
      .returning();
    return project;
  }

  // Workflow operations
  async getUserWorkflow(userId: string): Promise<UserWorkflow | undefined> {
    const [workflow] = await db.select().from(userWorkflows).where(eq(userWorkflows.userId, userId));
    return workflow;
  }

  async createWorkflow(workflowData: InsertUserWorkflow): Promise<UserWorkflow> {
    const [workflow] = await db.insert(userWorkflows).values([workflowData]).returning();
    return workflow;
  }

  async updateWorkflowStep(userId: string, step: string): Promise<UserWorkflow> {
    const existingWorkflow = await this.getUserWorkflow(userId);
    const currentCompletedSteps = existingWorkflow?.completedSteps || [];
    const currentStep = existingWorkflow?.currentStep;
    
    // Add current step to completed steps if it's not already there
    const updatedCompletedSteps = currentStep && !currentCompletedSteps.includes(currentStep)
      ? [...currentCompletedSteps, currentStep]
      : currentCompletedSteps;

    const [workflow] = await db
      .update(userWorkflows)
      .set({
        currentStep: step as any,
        completedSteps: updatedCompletedSteps as any,
        updatedAt: new Date(),
      })
      .where(eq(userWorkflows.userId, userId))
      .returning();
    return workflow;
  }

  async updateWorkflowFeasibility(userId: string, feasibilityCheckId: string): Promise<UserWorkflow> {
    const [workflow] = await db
      .update(userWorkflows)
      .set({
        feasibilityCheckId,
        updatedAt: new Date(),
      })
      .where(eq(userWorkflows.userId, userId))
      .returning();
    return workflow;
  }

  async updateWorkflowPlan(userId: string, planId: string): Promise<UserWorkflow> {
    const [workflow] = await db
      .update(userWorkflows)
      .set({
        selectedPlanId: planId,
        updatedAt: new Date(),
      })
      .where(eq(userWorkflows.userId, userId))
      .returning();
    return workflow;
  }

  async updateWorkflowQuote(userId: string, quoteId: string): Promise<UserWorkflow> {
    const [workflow] = await db
      .update(userWorkflows)
      .set({
        quoteId,
        updatedAt: new Date(),
      })
      .where(eq(userWorkflows.userId, userId))
      .returning();
    return workflow;
  }
}

export const storage = new DatabaseStorage();
