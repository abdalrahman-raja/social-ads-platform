import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Zap } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";

export default function Pricing() {
  const { isAuthenticated } = useAuth();
  const [billingPeriod, setBillingPeriod] = useState<"month" | "year">("month");

  const { data: currentSubscription } = trpc.subscriptions.current.useQuery();

  const handleSubscribe = (planId: number) => {
    if (!isAuthenticated) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }
    toast.info("ميزة الدفع قريباً");
  };

  const plans_data = [
    {
      id: 1,
      name: "Starter",
      description: "للبدء مع منصتنا",
      price: 29.99,
      currency: "$",
      features: [
        "حتى 5 حملات إعلانية",
        "منصتان متصلتان",
        "تحليلات أساسية",
        "دعم عبر البريد الإلكتروني",
        "صفحة هبوط واحدة",
      ],
      highlighted: false,
    },
    {
      id: 2,
      name: "Professional",
      description: "للمسوقين المحترفين",
      price: 79.99,
      currency: "$",
      features: [
        "حملات إعلانية غير محدودة",
        "5 منصات متصلة",
        "تحليلات متقدمة",
        "دعم الأولوية",
        "حتى 10 صفحات هبوط",
        "إنشاء محتوى بالذكاء الاصطناعي",
        "أكواد تتبع مخصصة",
      ],
      highlighted: true,
    },
    {
      id: 3,
      name: "Enterprise",
      description: "للشركات الكبيرة",
      price: 299.99,
      currency: "$",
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
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">خطط الأسعار</h1>
          <p className="text-xl text-muted-foreground mb-8">
            اختر الخطة المناسبة لاحتياجاتك
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <button
              onClick={() => setBillingPeriod("month")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                billingPeriod === "month"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              شهري
            </button>
            <button
              onClick={() => setBillingPeriod("year")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                billingPeriod === "year"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              سنوي
              <span className="ml-2 text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                توفير 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans_data.map((plan) => (
            <Card
              key={plan.id}
              className={`relative transition-all hover:shadow-lg ${
                plan.highlighted
                  ? "border-primary ring-2 ring-primary/50 md:scale-105"
                  : ""
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    الأكثر شيوعاً
                  </span>
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div>
                  <span className="text-4xl font-bold">{plan.currency}</span>
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">/شهر</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                onClick={() => handleSubscribe(plan.id)}
                >
                  {currentSubscription?.user_subscriptions?.planId === plan.id
                    ? "الخطة الحالية"
                    : "اختر هذه الخطة"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">الأسئلة الشائعة</h2>
          <div className="space-y-4">
            {[
              {
                question: "هل يمكنني تغيير الخطة لاحقاً؟",
                answer: "نعم، يمكنك تحديث أو تغيير خطتك في أي وقت من لوحة التحكم.",
              },
              {
                question: "هل هناك فترة تجريبية مجانية؟",
                answer: "نعم، نقدم فترة تجريبية مجانية لمدة 14 يوماً لجميع الخطط.",
              },
              {
                question: "ماذا يحدث إذا ألغيت الاشتراك؟",
                answer: "يمكنك إلغاء الاشتراك في أي وقت، وستفقد الوصول إلى الميزات المتقدمة.",
              },
              {
                question: "هل تقدمون دعماً للعملاء؟",
                answer: "نعم، نقدم دعماً عبر البريد الإلكتروني والدردشة المباشرة.",
              },
            ].map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
