import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums for better type safety
export const userRoleEnum = pgEnum('user_role', ['student', 'counselor', 'admin', 'volunteer']);
export const appointmentStatusEnum = pgEnum('appointment_status', ['scheduled', 'completed', 'cancelled', 'no_show']);
export const postStatusEnum = pgEnum('post_status', ['open', 'closed', 'archived']);
export const riskLevelEnum = pgEnum('risk_level', ['low', 'medium', 'high', 'crisis']);
export const sessionModeEnum = pgEnum('session_mode', ['online', 'campus']);
export const screeningTypeEnum = pgEnum('screening_type', ['PHQ-9', 'GAD-7']);

// Users table - supports both anonymous and identified users
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").unique(), // Nullable for anonymous users
  email: text("email").unique(), // Nullable for anonymous users
  password: text("password"), // Nullable for anonymous users
  isAnonymous: boolean("is_anonymous").notNull().default(true),
  role: userRoleEnum("role").notNull().default('student'),
  language: varchar("language", { length: 5 }).notNull().default('en'),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  lastActiveAt: timestamp("last_active_at").defaultNow()
});

// Mental health screenings
export const screenings = pgTable("screenings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  type: screeningTypeEnum("type").notNull(),
  responses: jsonb("responses").notNull(), // Store question responses as JSON
  score: integer("score").notNull(),
  riskLevel: riskLevelEnum("risk_level").notNull(),
  followUpRequired: boolean("follow_up_required").notNull().default(false),
  completedAt: timestamp("completed_at").defaultNow().notNull()
});

// Counselors and their availability
export const counselors = pgTable("counselors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(),
  specialties: jsonb("specialties").notNull(), // Array of specialties
  rating: integer("rating").notNull().default(50), // Rating out of 50 (5.0)
  isActive: boolean("is_active").notNull().default(true),
  availableHours: jsonb("available_hours").notNull(), // Schedule data
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Appointments
export const appointments = pgTable("appointments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  counselorId: varchar("counselor_id").references(() => counselors.id).notNull(),
  scheduledAt: timestamp("scheduled_at").notNull(),
  mode: sessionModeEnum("mode").notNull(),
  status: appointmentStatusEnum("status").notNull().default('scheduled'),
  notes: text("notes"), // Optional user notes
  isAnonymous: boolean("is_anonymous").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// Chat sessions with AI
export const chatSessions = pgTable("chat_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  messages: jsonb("messages").notNull(), // Array of messages
  crisisDetected: boolean("crisis_detected").notNull().default(false),
  interventionTriggered: boolean("intervention_triggered").notNull().default(false),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  lastMessageAt: timestamp("last_message_at").defaultNow(),
  endedAt: timestamp("ended_at")
});

// Forum posts for peer support
export const forumPosts = pgTable("forum_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  tags: jsonb("tags").notNull(), // Array of tags
  likes: integer("likes").notNull().default(0),
  status: postStatusEnum("status").notNull().default('open'),
  isAnonymous: boolean("is_anonymous").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// Forum replies
export const forumReplies = pgTable("forum_replies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").references(() => forumPosts.id, { onDelete: 'cascade' }).notNull(),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  content: text("content").notNull(),
  likes: integer("likes").notNull().default(0),
  isAnonymous: boolean("is_anonymous").notNull().default(true),
  isVolunteer: boolean("is_volunteer").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Resources for mental health education
export const resources = pgTable("resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: varchar("type", { length: 20 }).notNull(), // 'video', 'audio', 'article', 'guide'
  duration: text("duration"),
  language: varchar("language", { length: 5 }).notNull().default('en'),
  tags: jsonb("tags").notNull(),
  rating: integer("rating").notNull().default(0), // Rating out of 50 (5.0)
  url: text("url"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Crisis interventions log
export const crisisInterventions = pgTable("crisis_interventions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
  triggerType: varchar("trigger_type", { length: 20 }).notNull(), // 'chat', 'screening', 'manual'
  riskLevel: riskLevelEnum("risk_level").notNull(),
  handled: boolean("handled").notNull().default(false),
  notes: text("notes"),
  handledBy: varchar("handled_by"), // Admin/counselor ID
  createdAt: timestamp("created_at").defaultNow().notNull(),
  resolvedAt: timestamp("resolved_at")
});

// Create insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
  isAnonymous: true,
  role: true,
  language: true
});

export const insertScreeningSchema = createInsertSchema(screenings).pick({
  type: true,
  responses: true,
  score: true,
  riskLevel: true,
  followUpRequired: true
});

export const insertCounselorSchema = createInsertSchema(counselors).pick({
  name: true,
  title: true,
  specialties: true,
  rating: true,
  availableHours: true
});

export const insertAppointmentSchema = createInsertSchema(appointments).pick({
  counselorId: true,
  scheduledAt: true,
  mode: true,
  notes: true,
  isAnonymous: true
});

export const insertChatSessionSchema = createInsertSchema(chatSessions).pick({
  messages: true,
  crisisDetected: true,
  interventionTriggered: true
});

export const insertForumPostSchema = createInsertSchema(forumPosts).pick({
  title: true,
  content: true,
  tags: true,
  isAnonymous: true
});

export const insertForumReplySchema = createInsertSchema(forumReplies).pick({
  postId: true,
  content: true,
  isAnonymous: true,
  isVolunteer: true
});

export const insertResourceSchema = createInsertSchema(resources).pick({
  title: true,
  description: true,
  type: true,
  duration: true,
  language: true,
  tags: true,
  rating: true,
  url: true
});

export const insertCrisisInterventionSchema = createInsertSchema(crisisInterventions).pick({
  triggerType: true,
  riskLevel: true,
  notes: true
});

// Export types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Screening = typeof screenings.$inferSelect;
export type InsertScreening = z.infer<typeof insertScreeningSchema>;

export type Counselor = typeof counselors.$inferSelect;
export type InsertCounselor = z.infer<typeof insertCounselorSchema>;

export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;

export type ChatSession = typeof chatSessions.$inferSelect;
export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;

export type ForumPost = typeof forumPosts.$inferSelect;
export type InsertForumPost = z.infer<typeof insertForumPostSchema>;

export type ForumReply = typeof forumReplies.$inferSelect;
export type InsertForumReply = z.infer<typeof insertForumReplySchema>;

export type Resource = typeof resources.$inferSelect;
export type InsertResource = z.infer<typeof insertResourceSchema>;

export type CrisisIntervention = typeof crisisInterventions.$inferSelect;
export type InsertCrisisIntervention = z.infer<typeof insertCrisisInterventionSchema>;