import { db } from "./db";
import { 
  contacts, 
  reviews, 
  stylists, 
  transformations, 
  appointments,
  type Contact,
  type InsertContact,
  type Review,
  type InsertReview,
  type Stylist,
  type InsertStylist,
  type Transformation,
  type InsertTransformation,
  type Appointment,
  type InsertAppointment
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Contact submissions
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  // Reviews
  createReview(review: InsertReview): Promise<Review>;
  getApprovedReviews(): Promise<Review[]>;
  getAllReviews(): Promise<Review[]>;
  approveReview(id: number): Promise<void>;
  
  // Stylists
  createStylist(stylist: InsertStylist): Promise<Stylist>;
  getActiveStylists(): Promise<Stylist[]>;
  getStylist(id: number): Promise<Stylist | undefined>;
  
  // Transformations
  createTransformation(transformation: InsertTransformation): Promise<Transformation>;
  getTransformations(): Promise<Transformation[]>;
  
  // Appointments
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  getAppointments(): Promise<Appointment[]>;
  getAppointmentsByDate(date: Date): Promise<Appointment[]>;
}

export class DbStorage implements IStorage {
  // Contact submissions
  async createContact(contact: InsertContact): Promise<Contact> {
    const [result] = await db.insert(contacts).values(contact).returning();
    return result;
  }

  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  // Reviews
  async createReview(review: InsertReview): Promise<Review> {
    const [result] = await db.insert(reviews).values(review).returning();
    return result;
  }

  async getApprovedReviews(): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.isApproved, true))
      .orderBy(desc(reviews.createdAt));
  }

  async getAllReviews(): Promise<Review[]> {
    return await db.select().from(reviews).orderBy(desc(reviews.createdAt));
  }

  async approveReview(id: number): Promise<void> {
    await db.update(reviews).set({ isApproved: true }).where(eq(reviews.id, id));
  }

  // Stylists
  async createStylist(stylist: InsertStylist): Promise<Stylist> {
    const [result] = await db.insert(stylists).values(stylist).returning();
    return result;
  }

  async getActiveStylists(): Promise<Stylist[]> {
    return await db
      .select()
      .from(stylists)
      .where(eq(stylists.isActive, true))
      .orderBy(stylists.name);
  }

  async getStylist(id: number): Promise<Stylist | undefined> {
    const [result] = await db.select().from(stylists).where(eq(stylists.id, id));
    return result;
  }

  // Transformations
  async createTransformation(transformation: InsertTransformation): Promise<Transformation> {
    const [result] = await db.insert(transformations).values(transformation).returning();
    return result;
  }

  async getTransformations(): Promise<Transformation[]> {
    return await db.select().from(transformations).orderBy(desc(transformations.createdAt));
  }

  // Appointments
  async createAppointment(appointment: InsertAppointment): Promise<Appointment> {
    const appointmentData = {
      ...appointment,
      appointmentDate: typeof appointment.appointmentDate === 'string' 
        ? new Date(appointment.appointmentDate) 
        : appointment.appointmentDate,
    };
    const [result] = await db.insert(appointments).values(appointmentData).returning();
    return result;
  }

  async getAppointments(): Promise<Appointment[]> {
    return await db.select().from(appointments).orderBy(desc(appointments.createdAt));
  }

  async getAppointmentsByDate(date: Date): Promise<Appointment[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    return await db
      .select()
      .from(appointments)
      .where(eq(appointments.appointmentDate, date))
      .orderBy(appointments.appointmentDate);
  }
}

export const storage = new DbStorage();
