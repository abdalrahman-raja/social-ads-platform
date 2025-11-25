import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  campaigns: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const { getUserCampaigns } = await import("./db");
      return getUserCampaigns(ctx.user.id);
    }),
    create: protectedProcedure
      .input(
        z.object({
          name: z.string().min(1),
          description: z.string().optional(),
          objective: z.string().optional(),
          budget: z.number().optional(),
          currency: z.string().default("USD"),
          startDate: z.date().optional(),
          endDate: z.date().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await import("./db").then((m) => m.getDb());
        if (!db) throw new Error("قاعدة البيانات غير متوفرة");
        const { campaigns } = await import("../drizzle/schema");
        const [result] = await db.insert(campaigns).values({
          userId: ctx.user.id,
          name: input.name,
          description: input.description,
          objective: input.objective,
          budget: input.budget,
          currency: input.currency,
          startDate: input.startDate,
          endDate: input.endDate,
        });
        return { success: true };
      }),
  }),
  
  ads: router({
    list: protectedProcedure
      .input(z.object({ campaignId: z.number() }))
      .query(async ({ input }) => {
        const { getCampaignAds } = await import("./db");
        return getCampaignAds(input.campaignId);
      }),
  }),
  
  landingPages: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const { getUserLandingPages } = await import("./db");
      return getUserLandingPages(ctx.user.id);
    }),
  }),

  subscriptions: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const { getSubscriptionPlans } = await import("./db");
      return getSubscriptionPlans();
    }),
    current: protectedProcedure.query(async ({ ctx }) => {
      const { getUserSubscription } = await import("./db");
      return getUserSubscription(ctx.user.id);
    }),
    invoices: protectedProcedure.query(async ({ ctx }) => {
      const { getUserInvoices } = await import("./db");
      return getUserInvoices(ctx.user.id);
    }),
  }),
  
  platforms: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const { getUserPlatforms } = await import("./db");
      return getUserPlatforms(ctx.user.id);
    }),
    connect: protectedProcedure
      .input(
        z.object({
          platform: z.enum(["facebook", "tiktok", "snapchat", "instagram", "twitter", "linkedin", "youtube", "google_ads"]),
          accountName: z.string().min(1),
          accessToken: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await import("./db").then((m) => m.getDb());
        if (!db) throw new Error("قاعدة البيانات غير متوفرة");
        const { socialPlatforms } = await import("../drizzle/schema");
        await db.insert(socialPlatforms).values({
          userId: ctx.user.id,
          platform: input.platform,
          accountName: input.accountName,
          accessToken: input.accessToken,
        });
        return { success: true };
      }),
    disconnect: protectedProcedure
      .input(z.object({ platformId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const db = await import("./db").then((m) => m.getDb());
        if (!db) throw new Error("قاعدة البيانات غير متوفرة");
        const { socialPlatforms } = await import("../drizzle/schema");
        const { eq, and } = await import("drizzle-orm");
        await db.delete(socialPlatforms).where(
          and(
            eq(socialPlatforms.id, input.platformId),
            eq(socialPlatforms.userId, ctx.user.id)
          )
        );
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
