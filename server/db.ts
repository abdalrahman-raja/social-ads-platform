import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// دوال الحملات
export async function getUserCampaigns(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { campaigns } = await import("../drizzle/schema");
  const { eq, desc } = await import("drizzle-orm");
  return db.select().from(campaigns).where(eq(campaigns.userId, userId)).orderBy(desc(campaigns.createdAt));
}

export async function getCampaignById(campaignId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const { campaigns } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  const result = await db.select().from(campaigns).where(eq(campaigns.id, campaignId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// دوال الإعلانات
export async function getCampaignAds(campaignId: number) {
  const db = await getDb();
  if (!db) return [];
  const { ads } = await import("../drizzle/schema");
  const { eq, desc } = await import("drizzle-orm");
  return db.select().from(ads).where(eq(ads.campaignId, campaignId)).orderBy(desc(ads.createdAt));
}

// دوال صفحات الهبوط
export async function getUserLandingPages(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { landingPages } = await import("../drizzle/schema");
  const { eq, desc } = await import("drizzle-orm");
  return db.select().from(landingPages).where(eq(landingPages.userId, userId)).orderBy(desc(landingPages.createdAt));
}

// دوال المنصات الاجتماعية
export async function getUserPlatforms(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { socialPlatforms } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  return db.select().from(socialPlatforms).where(eq(socialPlatforms.userId, userId));
}

// دوال أكواد التتبع
export async function getUserTrackingPixels(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { trackingPixels } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  return db.select().from(trackingPixels).where(eq(trackingPixels.userId, userId));
}

// دوال المحتوى المولد
export async function getUserAIContent(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { aiGeneratedContent } = await import("../drizzle/schema");
  const { eq, desc } = await import("drizzle-orm");
  return db.select().from(aiGeneratedContent).where(eq(aiGeneratedContent.userId, userId)).orderBy(desc(aiGeneratedContent.createdAt));
}

// دوال الاشتراكات
export async function getUserSubscription(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const { userSubscriptions, subscriptionPlans } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");

  const result = await db
    .select()
    .from(userSubscriptions)
    .innerJoin(subscriptionPlans, eq(userSubscriptions.planId, subscriptionPlans.id))
    .where(eq(userSubscriptions.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getSubscriptionPlans() {
  const db = await getDb();
  if (!db) return [];

  const { subscriptionPlans } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");

  return db.select().from(subscriptionPlans).where(eq(subscriptionPlans.isActive, 1));
}

export async function createSubscription(
  userId: number,
  planId: number,
  stripeSubscriptionId: string,
  stripeCustomerId: string
) {
  const db = await getDb();
  if (!db) throw new Error("قاعدة البيانات غير متوفرة");

  const { userSubscriptions } = await import("../drizzle/schema");

  const result = await db.insert(userSubscriptions).values({
    userId,
    planId,
    stripeSubscriptionId,
    stripeCustomerId,
    status: "active",
  });

  return result;
}

export async function getUserInvoices(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const { invoices } = await import("../drizzle/schema");
  const { eq, desc } = await import("drizzle-orm");

  return db.select().from(invoices).where(eq(invoices.userId, userId)).orderBy(desc(invoices.createdAt));
}

export async function createInvoice(
  userId: number,
  subscriptionId: number | null,
  stripeInvoiceId: string,
  stripePaymentIntentId: string,
  amount: number,
  status: "draft" | "open" | "paid" | "void" | "uncollectible"
) {
  const db = await getDb();
  if (!db) throw new Error("قاعدة البيانات غير متوفرة");

  const { invoices } = await import("../drizzle/schema");

  return db.insert(invoices).values({
    userId,
    subscriptionId,
    stripeInvoiceId,
    stripePaymentIntentId,
    amount,
    status,
  });
}
