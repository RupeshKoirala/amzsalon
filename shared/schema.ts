import { z } from "zod";

// Contact Form Schema
export const insertContactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  smsConsent: z.boolean().default(false),
});

export type InsertContact = z.infer<typeof insertContactSchema>;
