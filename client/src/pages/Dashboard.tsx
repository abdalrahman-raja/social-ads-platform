import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, MousePointerClick, TrendingUp, Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: campaigns, isLoading: campaignsLoading } = trpc.campaigns.list.useQuery();
  
  const stats = [
    {
      title: "إجمالي الحملات",
      value: campaigns?.length || 0,
      icon: BarChart3,
      description: "الحملات النشطة والمكتملة",
    },
    {
      title: "معدل النقر",
      value: "4.2%",
      icon: MousePointerClick,
      description: "متوسط معدل النقر",
    },
    {
      title: "التحويلات",
      value: "1,234",
      icon: TrendingUp,
      description: "إجمالي التحويلات",
    },
    {
      title: "الوصول",
      value: "45.2K",
      icon: Users,
      description: "إجمالي الوصول",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
        <p className="text-muted-foreground mt-2">
          نظرة عامة على أداء حملاتك الإعلانية
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>الحملات الأخيرة</CardTitle>
            <CardDescription>آخر الحملات التي تم إنشاؤها</CardDescription>
          </CardHeader>
          <CardContent>
            {campaignsLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : campaigns && campaigns.length > 0 ? (
              <div className="space-y-3">
                {campaigns.slice(0, 5).map((campaign) => (
                  <div
                    key={campaign.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{campaign.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {campaign.status === "active" && "نشط"}
                        {campaign.status === "draft" && "مسودة"}
                        {campaign.status === "paused" && "متوقف"}
                        {campaign.status === "completed" && "مكتمل"}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(campaign.createdAt).toLocaleDateString("ar-SA")}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                لا توجد حملات بعد
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>الأداء الأسبوعي</CardTitle>
            <CardDescription>إحصائيات الأسبوع الحالي</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">مرات الظهور</span>
                <span className="font-bold">125,430</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">النقرات</span>
                <span className="font-bold">5,234</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">الإنفاق</span>
                <span className="font-bold">$2,450</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">العائد</span>
                <span className="font-bold text-green-500">$8,920</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
