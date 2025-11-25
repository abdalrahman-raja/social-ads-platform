import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { BarChart3, Sparkles, Target, Zap, ArrowRight } from "lucide-react";
import { APP_TITLE, getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    setLocation("/dashboard");
    return null;
  }

  const features = [
    {
      icon: Target,
      title: "إدارة الحملات",
      description: "أنشئ وأدر حملاتك الإعلانية على جميع منصات التواصل الاجتماعي",
    },
    {
      icon: Sparkles,
      title: "ذكاء اصطناعي متقدم",
      description: "استخدم الذكاء الاصطناعي لإنشاء نصوص وصور إعلانية احترافية",
    },
    {
      icon: BarChart3,
      title: "تحليلات متقدمة",
      description: "تتبع أداء حملاتك بتقارير ورسوم بيانية تفصيلية",
    },
    {
      icon: Zap,
      title: "صفحات هبوط ذكية",
      description: "أنشئ صفحات هبوط مخصصة بالذكاء الاصطناعي",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">{APP_TITLE}</span>
          </div>
          <Button asChild>
            <a href={getLoginUrl()}>تسجيل الدخول</a>
          </Button>
        </div>
      </header>

      <section className="container py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            <span>مدعوم بالذكاء الاصطناعي</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            منصة إدارة الإعلانات
            <br />
            <span className="text-primary">الذكية</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            أدر حملاتك الإعلانية على جميع منصات التواصل الاجتماعي من مكان واحد، مع قوة الذكاء الاصطناعي لإنشاء محتوى متميز
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg h-12">
              <a href={getLoginUrl()}>
                ابدأ الآن مجاناً
                <ArrowRight className="mr-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="container py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ميزات قوية</h2>
            <p className="text-xl text-muted-foreground">
              كل ما تحتاجه لإدارة حملاتك الإعلانية بنجاح
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20">
        <div className="mx-auto max-w-4xl text-center space-y-8 p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-primary/20">
          <h2 className="text-3xl md:text-4xl font-bold">
            جاهز للبدء؟
          </h2>
          <p className="text-xl text-muted-foreground">
            انضم إلى آلاف المسوقين الذين يثقون في منصتنا
          </p>
          <Button size="lg" asChild className="text-lg h-12">
            <a href={getLoginUrl()}>
              ابدأ الآن
              <ArrowRight className="mr-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border/40 py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2024 {APP_TITLE}. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
