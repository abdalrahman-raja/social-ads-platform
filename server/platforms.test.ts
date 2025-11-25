import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

describe("platforms router", () => {
  it("should list platforms for authenticated user", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const platforms = await caller.platforms.list();
    
    expect(Array.isArray(platforms)).toBe(true);
  });

  it("should connect a new platform", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.platforms.connect({
      platform: "tiktok",
      accountName: "Test TikTok Account",
      accessToken: "test-token-123",
    });

    expect(result).toHaveProperty("success");
    expect(result.success).toBe(true);
  });

  it("should connect Google Ads platform", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.platforms.connect({
      platform: "google_ads",
      accountName: "Test Google Ads Account",
    });

    expect(result).toHaveProperty("success");
    expect(result.success).toBe(true);
  });

  it("should connect Snapchat Ads platform", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.platforms.connect({
      platform: "snapchat",
      accountName: "Test Snapchat Account",
    });

    expect(result).toHaveProperty("success");
    expect(result.success).toBe(true);
  });
});
