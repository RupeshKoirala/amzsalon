import type { Express } from "express";
import { createServer, type Server } from "http";
import { insertContactSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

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

      // In a production environment, this would:
      // 1. Store the contact in a database
      // 2. Send an email notification to the salon
      // 3. Send a confirmation email to the customer
      
      console.log("Contact form submission received:", contactData);

      // Simulate successful processing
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

  const httpServer = createServer(app);

  return httpServer;
}
