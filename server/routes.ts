import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import Stripe from "stripe";
import { insertQuoteSchema, insertPaymentSchema, insertProjectSchema, insertBuilderSchema } from "@shared/schema";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-09-30.clover",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // ADU Plans routes
  app.get('/api/plans', async (req, res) => {
    try {
      const plans = await storage.getAllAduPlans();
      res.json(plans);
    } catch (error) {
      console.error("Error fetching plans:", error);
      res.status(500).json({ message: "Failed to fetch plans" });
    }
  });

  app.get('/api/plans/:id', async (req, res) => {
    try {
      const plan = await storage.getAduPlan(req.params.id);
      if (!plan) {
        return res.status(404).json({ message: "Plan not found" });
      }
      res.json(plan);
    } catch (error) {
      console.error("Error fetching plan:", error);
      res.status(500).json({ message: "Failed to fetch plan" });
    }
  });

  // Feasibility Check routes
  app.post('/api/feasibility-check', async (req, res) => {
    try {
      const userId = (req.user as any)?.claims?.sub || null;
      
      // TODO: Integrate with ATTOM API for real data
      // For now, return mock feasibility data
      const { address } = req.body;
      
      const mockFeasibilityData = {
        userId,
        address,
        lotSize: 6500,
        zoningType: "R1-1",
        maxADUSize: 1200,
        bedrooms: "1-2",
        setbackFront: 20,
        setbackRear: 5,
        setbackSide: 4,
        status: "yes" as const,
        attomData: {},
      };

      const check = await storage.createFeasibilityCheck(mockFeasibilityData);
      res.json(check);
    } catch (error) {
      console.error("Error creating feasibility check:", error);
      res.status(500).json({ message: "Failed to create feasibility check" });
    }
  });

  app.get('/api/feasibility-checks/:id', async (req, res) => {
    try {
      const check = await storage.getFeasibilityCheck(req.params.id);
      if (!check) {
        return res.status(404).json({ message: "Feasibility check not found" });
      }
      res.json(check);
    } catch (error) {
      console.error("Error fetching feasibility check:", error);
      res.status(500).json({ message: "Failed to fetch feasibility check" });
    }
  });

  // Quote routes
  app.post('/api/quotes', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const quoteData = insertQuoteSchema.parse({
        ...req.body,
        userId,
      });

      const quote = await storage.createQuote(quoteData);
      res.json(quote);
    } catch (error) {
      console.error("Error creating quote:", error);
      res.status(500).json({ message: "Failed to create quote" });
    }
  });

  app.get('/api/quotes/:id', isAuthenticated, async (req, res) => {
    try {
      const quote = await storage.getQuote(req.params.id);
      if (!quote) {
        return res.status(404).json({ message: "Quote not found" });
      }
      res.json(quote);
    } catch (error) {
      console.error("Error fetching quote:", error);
      res.status(500).json({ message: "Failed to fetch quote" });
    }
  });

  app.get('/api/user/quotes', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const quotes = await storage.getUserQuotes(userId);
      res.json(quotes);
    } catch (error) {
      console.error("Error fetching user quotes:", error);
      res.status(500).json({ message: "Failed to fetch quotes" });
    }
  });

  // Stripe payment route for deposit payments
  app.post("/api/create-payment-intent", isAuthenticated, async (req: any, res) => {
    try {
      const { amount, quoteId } = req.body;
      const userId = req.user.claims.sub;

      // Validate that the quote belongs to the user
      const quote = await storage.getQuote(quoteId);
      if (!quote) {
        return res.status(404).json({ message: "Quote not found" });
      }
      if (quote.userId !== userId) {
        return res.status(403).json({ message: "Unauthorized to create payment for this quote" });
      }

      // Validate amount matches quote deposit amount
      if (amount !== quote.depositAmount) {
        return res.status(400).json({ message: "Payment amount does not match quote deposit amount" });
      }

      const amountInCents = Math.round(amount * 100);

      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: "usd",
        metadata: {
          userId,
          quoteId,
          amountInCents: amountInCents.toString(),
        },
      });

      // Create payment record
      const payment = await storage.createPayment({
        userId,
        quoteId,
        amount,
        method: "card",
        status: "pending",
        stripePaymentIntentId: paymentIntent.id,
      });

      res.json({
        clientSecret: paymentIntent.client_secret,
        paymentId: payment.id,
      });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Stripe webhook for payment events (secured with signature verification)
  app.post("/api/stripe-webhook", async (req, res) => {
    const sig = req.headers['stripe-signature'];

    if (!sig) {
      return res.status(400).send('Missing Stripe signature');
    }

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET || ''
      );
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    try {
      switch (event.type) {
        case 'payment_intent.succeeded':
          const paymentIntent = event.data.object;
          const paymentIntentId = paymentIntent.id;
          
          // Update payment status
          await storage.updatePaymentStatusByStripeId(paymentIntentId, 'completed');
          console.log('Payment succeeded:', paymentIntentId);
          break;
        
        case 'payment_intent.payment_failed':
          const failedPayment = event.data.object;
          await storage.updatePaymentStatusByStripeId(failedPayment.id, 'failed');
          console.log('Payment failed:', failedPayment.id);
          break;

        default:
          console.log(`Unhandled event type ${event.type}`);
      }

      res.json({ received: true });
    } catch (error) {
      console.error("Error processing webhook:", error);
      res.status(500).json({ message: "Webhook processing failed" });
    }
  });

  // Builder routes
  app.post('/api/builders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Check if builder profile already exists for this user
      const existingBuilder = await storage.getBuilderByUserId(userId);
      if (existingBuilder) {
        return res.status(400).json({ message: "Builder profile already exists" });
      }

      const builderData = insertBuilderSchema.parse({
        ...req.body,
        userId,
      });

      const builder = await storage.createBuilder(builderData);
      
      // Update user type to builder
      await storage.upsertUser({
        id: userId,
        userType: "builder",
      });

      res.json(builder);
    } catch (error) {
      console.error("Error creating builder:", error);
      res.status(500).json({ message: "Failed to create builder profile" });
    }
  });

  app.get('/api/builders', async (req, res) => {
    try {
      const { zipCode } = req.query;
      let builders: any[] = [];
      
      if (zipCode) {
        builders = await storage.getBuildersByZipCode(zipCode as string);
      }
      
      res.json(builders);
    } catch (error) {
      console.error("Error fetching builders:", error);
      res.status(500).json({ message: "Failed to fetch builders" });
    }
  });

  app.get('/api/builders/:id', async (req, res) => {
    try {
      const builder = await storage.getBuilder(req.params.id);
      if (!builder) {
        return res.status(404).json({ message: "Builder not found" });
      }
      res.json(builder);
    } catch (error) {
      console.error("Error fetching builder:", error);
      res.status(500).json({ message: "Failed to fetch builder" });
    }
  });

  // Project routes
  app.post('/api/projects', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const projectData = insertProjectSchema.parse({
        ...req.body,
        userId,
      });

      const project = await storage.createProject(projectData);
      res.json(project);
    } catch (error) {
      console.error("Error creating project:", error);
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  app.get('/api/user/projects', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const projects = await storage.getUserProjects(userId);
      res.json(projects);
    } catch (error) {
      console.error("Error fetching user projects:", error);
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.patch('/api/projects/:id/builder', isAuthenticated, async (req, res) => {
    try {
      const { builderId } = req.body;
      const project = await storage.updateProjectBuilder(req.params.id, builderId);
      res.json(project);
    } catch (error) {
      console.error("Error updating project builder:", error);
      res.status(500).json({ message: "Failed to update project builder" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
