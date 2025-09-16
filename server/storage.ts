import { db } from "./db";
import { 
  type User, type InsertUser, type Screening, type InsertScreening,
  type Counselor, type InsertCounselor, type Appointment, type InsertAppointment,
  type ChatSession, type InsertChatSession, type ForumPost, type InsertForumPost,
  type ForumReply, type InsertForumReply, type Resource, type InsertResource,
  type CrisisIntervention, type InsertCrisisIntervention,
  users, screenings, counselors, appointments, chatSessions, forumPosts, forumReplies, resources, crisisInterventions,
  appointmentStatusEnum
} from "@shared/schema";
import { eq, desc, sql, inArray } from "drizzle-orm";
import bcrypt from "bcrypt";

export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createAnonymousUser(language?: string): Promise<User>;
  validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean>;
  hashPassword(password: string): Promise<string>;

  // Mental health screenings
  createScreening(userId: string, screening: InsertScreening): Promise<Screening>;
  getUserScreenings(userId: string): Promise<Screening[]>;
  getHighRiskScreenings(): Promise<(Screening & { user: User })[]>;

  // Counselor management
  getAllCounselors(): Promise<Counselor[]>;
  getCounselor(id: string): Promise<Counselor | undefined>;
  createCounselor(counselor: InsertCounselor): Promise<Counselor>;

  // Appointment management
  createAppointment(userId: string, appointment: InsertAppointment): Promise<Appointment>;
  getUserAppointments(userId: string): Promise<(Appointment & { counselor: Counselor })[]>;
  getCounselorAppointments(counselorId: string): Promise<(Appointment & { user: User })[]>;
  updateAppointmentStatus(id: string, status: 'scheduled' | 'completed' | 'cancelled' | 'no_show'): Promise<void>;

  // Chat sessions
  createChatSession(userId: string, session: InsertChatSession): Promise<ChatSession>;
  getChatSession(id: string): Promise<ChatSession | undefined>;
  updateChatSession(id: string, updates: Partial<ChatSession>): Promise<void>;
  getUserChatSessions(userId: string): Promise<ChatSession[]>;

  // Forum functionality
  createForumPost(userId: string, post: InsertForumPost): Promise<ForumPost>;
  getAllForumPosts(limit?: number): Promise<(ForumPost & { replyCount: number })[]>;
  getForumPost(id: string): Promise<ForumPost | undefined>;
  createForumReply(userId: string, reply: InsertForumReply): Promise<ForumReply>;
  getPostReplies(postId: string): Promise<ForumReply[]>;
  likePost(postId: string, increment?: number): Promise<void>;
  likeReply(replyId: string, increment?: number): Promise<void>;

  // Resources
  getAllResources(): Promise<Resource[]>;
  getResourcesByLanguage(language: string): Promise<Resource[]>;
  getResourcesByTags(tags: string[]): Promise<Resource[]>;
  createResource(resource: InsertResource): Promise<Resource>;

  // Crisis interventions
  createCrisisIntervention(userId: string, intervention: InsertCrisisIntervention): Promise<CrisisIntervention>;
  getPendingCrisisInterventions(): Promise<(CrisisIntervention & { user: User })[]>;
  updateCrisisIntervention(id: string, handled: boolean, notes?: string): Promise<void>;

  // Analytics (anonymized)
  getAnalytics(): Promise<{
    activeUsers: number;
    chatSessions: number;
    appointments: number;
    highRiskScreenings: number;
    anonymousUserPercentage: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User management
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Hash password if provided
    const userData = { ...insertUser };
    if (userData.password) {
      userData.password = await this.hashPassword(userData.password);
    }

    const [user] = await db.insert(users).values({
      ...userData,
      createdAt: new Date(),
      lastActiveAt: new Date()
    }).returning();
    return user;
  }

  async validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }

  async createAnonymousUser(language: string = 'en'): Promise<User> {
    const [user] = await db.insert(users).values({
      isAnonymous: true,
      language,
      role: 'student',
      createdAt: new Date(),
      lastActiveAt: new Date()
    }).returning();
    return user;
  }

  // Mental health screenings
  async createScreening(userId: string, screening: InsertScreening): Promise<Screening> {
    const [newScreening] = await db.insert(screenings).values({
      ...screening,
      userId,
      completedAt: new Date()
    }).returning();
    return newScreening;
  }

  async getUserScreenings(userId: string): Promise<Screening[]> {
    return await db.select().from(screenings)
      .where(eq(screenings.userId, userId))
      .orderBy(desc(screenings.completedAt));
  }

  async getHighRiskScreenings(): Promise<(Screening & { user: User })[]> {
    const results = await db.select({
      // Screening fields
      id: screenings.id,
      userId: screenings.userId,
      type: screenings.type,
      responses: screenings.responses,
      score: screenings.score,
      riskLevel: screenings.riskLevel,
      followUpRequired: screenings.followUpRequired,
      completedAt: screenings.completedAt,
      // User fields
      user: {
        id: users.id,
        username: users.username,
        email: users.email,
        password: users.password,
        isAnonymous: users.isAnonymous,
        role: users.role,
        language: users.language,
        createdAt: users.createdAt,
        lastActiveAt: users.lastActiveAt
      }
    })
    .from(screenings)
    .innerJoin(users, eq(screenings.userId, users.id))
    .where(eq(screenings.riskLevel, 'high'))
    .orderBy(desc(screenings.completedAt));

    return results.map(result => ({
      ...result,
      user: result.user
    })) as (Screening & { user: User })[];
  }

  // Counselor management
  async getAllCounselors(): Promise<Counselor[]> {
    return await db.select().from(counselors)
      .where(eq(counselors.isActive, true))
      .orderBy(desc(counselors.rating));
  }

  async getCounselor(id: string): Promise<Counselor | undefined> {
    const [counselor] = await db.select().from(counselors).where(eq(counselors.id, id));
    return counselor;
  }

  async createCounselor(counselor: InsertCounselor): Promise<Counselor> {
    const [newCounselor] = await db.insert(counselors).values({
      ...counselor,
      createdAt: new Date()
    }).returning();
    return newCounselor;
  }

  // Appointment management
  async createAppointment(userId: string, appointment: InsertAppointment): Promise<Appointment> {
    const [newAppointment] = await db.insert(appointments).values({
      ...appointment,
      userId,
      createdAt: new Date(),
      updatedAt: new Date()
    }).returning();
    return newAppointment;
  }

  async getUserAppointments(userId: string): Promise<(Appointment & { counselor: Counselor })[]> {
    const results = await db.select({
      // Appointment fields
      id: appointments.id,
      userId: appointments.userId,
      counselorId: appointments.counselorId,
      scheduledAt: appointments.scheduledAt,
      mode: appointments.mode,
      status: appointments.status,
      notes: appointments.notes,
      isAnonymous: appointments.isAnonymous,
      createdAt: appointments.createdAt,
      updatedAt: appointments.updatedAt,
      // Counselor fields
      counselor: {
        id: counselors.id,
        name: counselors.name,
        title: counselors.title,
        specialties: counselors.specialties,
        rating: counselors.rating,
        isActive: counselors.isActive,
        availableHours: counselors.availableHours,
        createdAt: counselors.createdAt
      }
    })
    .from(appointments)
    .innerJoin(counselors, eq(appointments.counselorId, counselors.id))
    .where(eq(appointments.userId, userId))
    .orderBy(desc(appointments.scheduledAt));

    return results.map(result => ({
      ...result,
      counselor: result.counselor
    })) as (Appointment & { counselor: Counselor })[];
  }

  async getCounselorAppointments(counselorId: string): Promise<(Appointment & { user: User })[]> {
    const results = await db.select({
      // Appointment fields
      id: appointments.id,
      userId: appointments.userId,
      counselorId: appointments.counselorId,
      scheduledAt: appointments.scheduledAt,
      mode: appointments.mode,
      status: appointments.status,
      notes: appointments.notes,
      isAnonymous: appointments.isAnonymous,
      createdAt: appointments.createdAt,
      updatedAt: appointments.updatedAt,
      // User fields
      user: {
        id: users.id,
        username: users.username,
        email: users.email,
        password: users.password,
        isAnonymous: users.isAnonymous,
        role: users.role,
        language: users.language,
        createdAt: users.createdAt,
        lastActiveAt: users.lastActiveAt
      }
    })
    .from(appointments)
    .innerJoin(users, eq(appointments.userId, users.id))
    .where(eq(appointments.counselorId, counselorId))
    .orderBy(desc(appointments.scheduledAt));

    return results.map(result => ({
      ...result,
      user: result.user
    })) as (Appointment & { user: User })[];
  }

  async updateAppointmentStatus(id: string, status: 'scheduled' | 'completed' | 'cancelled' | 'no_show'): Promise<void> {
    // Validate status is a valid enum value
    const validStatuses = ['scheduled', 'completed', 'cancelled', 'no_show'] as const;
    if (!validStatuses.includes(status)) {
      throw new Error(`Invalid appointment status: ${status}`);
    }

    await db.update(appointments)
      .set({ status, updatedAt: new Date() })
      .where(eq(appointments.id, id));
  }

  // Chat sessions
  async createChatSession(userId: string, session: InsertChatSession): Promise<ChatSession> {
    const [newSession] = await db.insert(chatSessions).values({
      ...session,
      userId,
      startedAt: new Date(),
      lastMessageAt: new Date()
    }).returning();
    return newSession;
  }

  async getChatSession(id: string): Promise<ChatSession | undefined> {
    const [session] = await db.select().from(chatSessions).where(eq(chatSessions.id, id));
    return session;
  }

  async updateChatSession(id: string, updates: Partial<ChatSession>): Promise<void> {
    await db.update(chatSessions)
      .set({ ...updates, lastMessageAt: new Date() })
      .where(eq(chatSessions.id, id));
  }

  async getUserChatSessions(userId: string): Promise<ChatSession[]> {
    return await db.select().from(chatSessions)
      .where(eq(chatSessions.userId, userId))
      .orderBy(desc(chatSessions.startedAt));
  }

  // Forum functionality
  async createForumPost(userId: string, post: InsertForumPost): Promise<ForumPost> {
    const [newPost] = await db.insert(forumPosts).values({
      ...post,
      userId,
      createdAt: new Date(),
      updatedAt: new Date()
    }).returning();
    return newPost;
  }

  async getAllForumPosts(limit: number = 50): Promise<(ForumPost & { replyCount: number })[]> {
    const posts = await db.select().from(forumPosts)
      .where(eq(forumPosts.status, 'open'))
      .orderBy(desc(forumPosts.createdAt))
      .limit(limit);
    
    // Add reply count to each post
    const postsWithCounts = await Promise.all(
      posts.map(async (post) => {
        const [{ count }] = await db.select({
          count: sql<number>`COUNT(*)`
        }).from(forumReplies).where(eq(forumReplies.postId, post.id));
        
        return {
          ...post,
          replyCount: count
        };
      })
    );
    
    return postsWithCounts;
  }

  async getForumPost(id: string): Promise<ForumPost | undefined> {
    const [post] = await db.select().from(forumPosts).where(eq(forumPosts.id, id));
    return post;
  }

  async createForumReply(userId: string, reply: InsertForumReply): Promise<ForumReply> {
    const [newReply] = await db.insert(forumReplies).values({
      ...reply,
      userId,
      createdAt: new Date()
    }).returning();
    return newReply;
  }

  async getPostReplies(postId: string): Promise<ForumReply[]> {
    return await db.select().from(forumReplies)
      .where(eq(forumReplies.postId, postId))
      .orderBy(forumReplies.createdAt);
  }

  async likePost(postId: string, increment: number = 1): Promise<void> {
    await db.update(forumPosts)
      .set({ 
        likes: sql`${forumPosts.likes} + ${increment}`,
        updatedAt: new Date()
      })
      .where(eq(forumPosts.id, postId));
  }

  async likeReply(replyId: string, increment: number = 1): Promise<void> {
    await db.update(forumReplies)
      .set({ likes: sql`${forumReplies.likes} + ${increment}` })
      .where(eq(forumReplies.id, replyId));
  }

  // Resources
  async getAllResources(): Promise<Resource[]> {
    return await db.select().from(resources)
      .where(eq(resources.isActive, true))
      .orderBy(desc(resources.rating), desc(resources.createdAt));
  }

  async getResourcesByLanguage(language: string): Promise<Resource[]> {
    return await db.select().from(resources)
      .where(eq(resources.language, language))
      .orderBy(desc(resources.rating));
  }

  async getResourcesByTags(tags: string[]): Promise<Resource[]> {
    if (tags.length === 0) {
      return [];
    }
    
    // Use safe parameter binding to prevent SQL injection
    // Build a query that checks if any tag in the array matches
    const conditions = tags.map(tag => 
      sql`${resources.tags}::jsonb ? ${tag}`
    );
    
    return await db.select().from(resources)
      .where(sql`(${sql.join(conditions, sql` OR `)})`)
      .orderBy(desc(resources.rating));
  }

  async createResource(resource: InsertResource): Promise<Resource> {
    const [newResource] = await db.insert(resources).values({
      ...resource,
      createdAt: new Date()
    }).returning();
    return newResource;
  }

  // Crisis interventions
  async createCrisisIntervention(userId: string, intervention: InsertCrisisIntervention): Promise<CrisisIntervention> {
    const [newIntervention] = await db.insert(crisisInterventions).values({
      ...intervention,
      userId,
      createdAt: new Date()
    }).returning();
    return newIntervention;
  }

  async getPendingCrisisInterventions(): Promise<(CrisisIntervention & { user: User })[]> {
    const results = await db.select({
      // CrisisIntervention fields
      id: crisisInterventions.id,
      userId: crisisInterventions.userId,
      triggerType: crisisInterventions.triggerType,
      riskLevel: crisisInterventions.riskLevel,
      handled: crisisInterventions.handled,
      notes: crisisInterventions.notes,
      handledBy: crisisInterventions.handledBy,
      createdAt: crisisInterventions.createdAt,
      resolvedAt: crisisInterventions.resolvedAt,
      // User fields
      user: {
        id: users.id,
        username: users.username,
        email: users.email,
        password: users.password,
        isAnonymous: users.isAnonymous,
        role: users.role,
        language: users.language,
        createdAt: users.createdAt,
        lastActiveAt: users.lastActiveAt
      }
    })
    .from(crisisInterventions)
    .innerJoin(users, eq(crisisInterventions.userId, users.id))
    .where(eq(crisisInterventions.handled, false))
    .orderBy(desc(crisisInterventions.createdAt));

    return results.map(result => ({
      ...result,
      user: result.user
    })) as (CrisisIntervention & { user: User })[];
  }

  async updateCrisisIntervention(id: string, handled: boolean, notes?: string): Promise<void> {
    const updates: any = { 
      handled, 
      resolvedAt: handled ? new Date() : null 
    };
    if (notes) updates.notes = notes;

    await db.update(crisisInterventions)
      .set(updates)
      .where(eq(crisisInterventions.id, id));
  }

  // Analytics
  async getAnalytics(): Promise<{
    activeUsers: number;
    chatSessions: number;
    appointments: number;
    highRiskScreenings: number;
    anonymousUserPercentage: number;
  }> {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    // Get active users count (last week)
    const [activeUsersResult] = await db.select({
      count: sql<number>`COUNT(*)`
    }).from(users).where(sql`${users.lastActiveAt} >= ${weekAgo}`);

    // Get chat sessions count (last week)
    const [chatSessionsResult] = await db.select({
      count: sql<number>`COUNT(*)`
    }).from(chatSessions).where(sql`${chatSessions.startedAt} >= ${weekAgo}`);

    // Get appointments count (last week)
    const [appointmentsResult] = await db.select({
      count: sql<number>`COUNT(*)`
    }).from(appointments).where(sql`${appointments.createdAt} >= ${weekAgo}`);

    // Get high risk screenings count (last week)
    const [highRiskResult] = await db.select({
      count: sql<number>`COUNT(*)`
    }).from(screenings).where(sql`${screenings.completedAt} >= ${weekAgo} AND ${screenings.riskLevel} = 'high'`);

    // Get anonymous user percentage
    const [totalUsersResult] = await db.select({
      count: sql<number>`COUNT(*)`
    }).from(users);

    const [anonymousUsersResult] = await db.select({
      count: sql<number>`COUNT(*)`
    }).from(users).where(eq(users.isAnonymous, true));

    const anonymousUserPercentage = totalUsersResult.count > 0 
      ? Math.round((anonymousUsersResult.count / totalUsersResult.count) * 100)
      : 0;

    return {
      activeUsers: activeUsersResult.count,
      chatSessions: chatSessionsResult.count,
      appointments: appointmentsResult.count,
      highRiskScreenings: highRiskResult.count,
      anonymousUserPercentage
    };
  }
}

export const storage = new DatabaseStorage();