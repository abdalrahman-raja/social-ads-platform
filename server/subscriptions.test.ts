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

describe("subscriptions router", () => {
  it("should list subscription plans", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const plans = await caller.subscriptions.list();
    
    expect(Array.isArray(plans)).toBe(true);
  });

  it("should get current subscription for user", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const subscription = await caller.subscriptions.current();
    
    // May be undefined if user has no subscription
    expect(subscription === undefined || typeof subscription === "object").toBe(true);
  });

  it("should get user invoices", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const invoices = await caller.subscriptions.invoices();
    
    expect(Array.isArray(invoices)).toBe(true);
  });
});
