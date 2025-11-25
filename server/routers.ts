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
  
  platforms: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const { getUserPlatforms } = await import("./db");
      return getUserPlatforms(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
