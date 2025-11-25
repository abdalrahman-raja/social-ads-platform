import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  Settings,
  FileText,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useLocation } from "wouter";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // التحقق من أن المستخدم مسؤول
  if (user?.role !== "admin") {
    setLocation("/dashboard");
    return null;
  }

  // بيانات العينة للإحصائيات
  const stats = [
    {
      title: "إجمالي المستخدمين",
      value: "2,543",
      change: "+12.5%",
      icon: Users,
      color: "bg-blue-500/10 text-blue-500",
    },
    {
      title: "الإيرادات الشهرية",
      value: "$45,231",
      change: "+8.2%",
      icon: DollarSign,
      color: "bg-green-500/10 text-green-500",
    },
    {
      title: "الحملات النشطة",
      value: "1,234",
      change: "+23.1%",
      icon: Activity,
      color: "bg-purple-500/10 text-purple-500",
    },
    {
      title: "معدل النمو",
      value: "4.2%",
      change: "+2.1%",
      icon: TrendingUp,
      color: "bg-orange-500/10 text-orange-500",
    },
  ];

  // بيانات الإيرادات الشهرية
  const revenueData = [
    { month: "يناير", revenue: 4000, users: 240 },
    { month: "فبراير", revenue: 3000, users: 221 },
    { month: "مارس", revenue: 2000, users: 229 },
    { month: "أبريل", revenue: 2780, users: 200 },
    { month: "مايو", revenue: 1890, users: 218 },
    { month: "يونيو", revenue: 2390, users: 250 },
  ];

  // بيانات توزيع الخطط
  const planDistribution = [
    { name: "Starter", value: 400 },
    { name: "Professional", value: 300 },
    { name: "Enterprise", value: 200 },
  ];

  const COLORS = ["#8b5cf6", "#3b82f6", "#10b981"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">لوحة تحكم المسؤول</h1>
          <p className="text-muted-foreground">مرحباً {user?.name}، إليك ملخص الأداء</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${stat.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-green-500 mt-2">{stat.change} من الشهر الماضي</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>الإيرادات والمستخدمين</CardTitle>
              <CardDescription>بيانات آخر 6 أشهر</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8b5cf6"
                    name="الإيرادات ($1000)"
                  />
                  <Line type="monotone" dataKey="users" stroke="#3b82f6" name="المستخدمين" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Plan Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>توزيع الخطط</CardTitle>
              <CardDescription>توزيع المستخدمين حسب الخطة</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="users" className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="users">المستخدمون</TabsTrigger>
            <TabsTrigger value="subscriptions">الاشتراكات</TabsTrigger>
            <TabsTrigger value="campaigns">الحملات</TabsTrigger>
            <TabsTrigger value="reports">التقارير</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>إدارة المستخدمين</CardTitle>
                <CardDescription>قائمة المستخدمين النشطين والخاملين</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          {String.fromCharCode(64 + i)}
                        </div>
                        <div>
                          <p className="font-medium">المستخدم {i}</p>
                          <p className="text-sm text-muted-foreground">user{i}@example.com</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm bg-green-500/20 text-green-500 px-3 py-1 rounded-full">
                          نشط
                        </span>
                        <Button variant="outline" size="sm">
                          تفاصيل
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscriptions Tab */}
          <TabsContent value="subscriptions">
            <Card>
              <CardHeader>
                <CardTitle>الاشتراكات</CardTitle>
                <CardDescription>إدارة الاشتراكات والخطط</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Starter", count: 400, revenue: "$11,996" },
                    { name: "Professional", count: 300, revenue: "$23,997" },
                    { name: "Enterprise", count: 200, revenue: "$59,998" },
                  ].map((plan) => (
                    <div
                      key={plan.name}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{plan.name}</p>
                        <p className="text-sm text-muted-foreground">{plan.count} مستخدم</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{plan.revenue}</p>
                        <p className="text-sm text-muted-foreground">إجمالي الإيرادات</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Campaigns Tab */}
          <TabsContent value="campaigns">
            <Card>
              <CardHeader>
                <CardTitle>الحملات الإعلانية</CardTitle>
                <CardDescription>إحصائيات الحملات النشطة</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">حملة {i}</p>
                        <p className="text-sm text-muted-foreground">
                          {1234 * i} مشاهدة • {567 * i} نقرة
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <Button variant="outline" size="sm">
                          عرض التفاصيل
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>التقارير</CardTitle>
                <CardDescription>إنشاء وتحميل التقارير</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "تقرير الإيرادات الشهري", date: "2024-01-15" },
                    { name: "تقرير المستخدمين", date: "2024-01-14" },
                    { name: "تقرير الأداء", date: "2024-01-13" },
                  ].map((report, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">{report.name}</p>
                          <p className="text-sm text-muted-foreground">{report.date}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        تحميل
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Settings Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              الإعدادات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">إدارة الخطط والأسعار</p>
                  <p className="text-sm text-muted-foreground">تحديث خطط الاشتراك والأسعار</p>
                </div>
                <Button variant="outline">تعديل</Button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">إعدادات البريد الإلكتروني</p>
                  <p className="text-sm text-muted-foreground">إدارة قوالب البريد الإلكتروني</p>
                </div>
                <Button variant="outline">تعديل</Button>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">إعدادات الأمان</p>
                  <p className="text-sm text-muted-foreground">إدارة مفاتيح API والأمان</p>
                </div>
                <Button variant="outline">تعديل</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
