import type { Express } from "express";
import { createServer, type Server } from "http";
import { 
  insertContactSchema, 
  insertReviewSchema,
  insertStylistSchema,
  insertTransformationSchema,
  insertAppointmentSchema
} from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const result = insertContactSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          error: validationError.message 
        });
      }

      const contactData = result.data;
      
      // Store contact submission in database
      await storage.createContact(contactData);

      return res.status(200).json({ 
        message: "Thank you for contacting us! We'll get back to you soon.",
        success: true 
      });
    } catch (error) {
      console.error("Error processing contact form:", error);
      return res.status(500).json({ 
        error: "An error occurred while processing your request. Please try again." 
      });
    }
  });

  // Reviews endpoints
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getApprovedReviews();
      return res.status(200).json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      return res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.post("/api/reviews", async (req, res) => {
    try {
      const result = insertReviewSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const review = await storage.createReview(result.data);
      return res.status(201).json({ 
        message: "Thank you for your review! It will be published after approval.",
        success: true,
        review 
      });
    } catch (error) {
      console.error("Error creating review:", error);
      return res.status(500).json({ error: "Failed to submit review" });
    }
  });

  // Stylists endpoints
  app.get("/api/stylists", async (req, res) => {
    try {
      const stylists = await storage.getActiveStylists();
      return res.status(200).json(stylists);
    } catch (error) {
      console.error("Error fetching stylists:", error);
      return res.status(500).json({ error: "Failed to fetch stylists" });
    }
  });

  app.post("/api/stylists", async (req, res) => {
    try {
      const result = insertStylistSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const stylist = await storage.createStylist(result.data);
      return res.status(201).json(stylist);
    } catch (error) {
      console.error("Error creating stylist:", error);
      return res.status(500).json({ error: "Failed to create stylist" });
    }
  });

  // Transformations endpoints
  app.get("/api/transformations", async (req, res) => {
    try {
      const transformations = await storage.getTransformations();
      return res.status(200).json(transformations);
    } catch (error) {
      console.error("Error fetching transformations:", error);
      return res.status(500).json({ error: "Failed to fetch transformations" });
    }
  });

  app.post("/api/transformations", async (req, res) => {
    try {
      const result = insertTransformationSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const transformation = await storage.createTransformation(result.data);
      return res.status(201).json(transformation);
    } catch (error) {
      console.error("Error creating transformation:", error);
      return res.status(500).json({ error: "Failed to create transformation" });
    }
  });

  // Appointments endpoints
  app.get("/api/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAppointments();
      return res.status(200).json(appointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      return res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });

  app.post("/api/appointments", async (req, res) => {
    try {
      const result = insertAppointmentSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ error: validationError.message });
      }

      const appointment = await storage.createAppointment(result.data);
      return res.status(201).json({ 
        message: "Appointment booked successfully! We'll contact you to confirm.",
        success: true,
        appointment 
      });
    } catch (error) {
      console.error("Error creating appointment:", error);
      return res.status(500).json({ error: "Failed to create appointment" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
