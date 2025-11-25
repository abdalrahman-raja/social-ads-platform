/**
 * Stripe Products Configuration
 * Define all subscription plans and products here
 */

export const SUBSCRIPTION_PLANS = {
  STARTER: {
    id: "starter",
    name: "Starter",
    description: "للبدء مع منصتنا",
    price: 2999, // $29.99
    currency: "USD",
    interval: "month" as const,
    features: [
      "حتى 5 حملات إعلانية",
      "منصتان متصلتان",
      "تحليلات أساسية",
      "دعم عبر البريد الإلكتروني",
      "صفحة هبوط واحدة",
    ],
  },
  PROFESSIONAL: {
    id: "professional",
    name: "Professional",
    description: "للمسوقين المحترفين",
    price: 7999, // $79.99
    currency: "USD",
    interval: "month" as const,
    features: [
      "حملات إعلانية غير محدودة",
      "5 منصات متصلة",
      "تحليلات متقدمة",
      "دعم الأولوية",
      "حتى 10 صفحات هبوط",
      "إنشاء محتوى بالذكاء الاصطناعي",
      "أكواد تتبع مخصصة",
    ],
  },
  ENTERPRISE: {
    id: "enterprise",
    name: "Enterprise",
    description: "للشركات الكبيرة",
    price: 29999, // $299.99
    currency: "USD",
    interval: "month" as const,
    features: [
      "كل ميزات Professional",
      "جميع المنصات المتاحة",
      "تحليلات متقدمة جداً",
      "دعم 24/7",
      "صفحات هبوط غير محدودة",
      "API مخصص",
      "مدير حساب مخصص",
      "تدريب مخصص",
    ],
  },
} as const;

export const ANNUAL_DISCOUNT = 0.2; // 20% discount for annual billing

export type SubscriptionPlanId = keyof typeof SUBSCRIPTION_PLANS;
