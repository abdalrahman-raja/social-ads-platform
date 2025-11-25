import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts";
import { Download, Filter, TrendingUp, TrendingDown } from "lucide-react";

export default function Analytics() {
  const [dateRange, setDateRange] = useState("7days");
  const [selectedCampaign, setSelectedCampaign] = useState("all");

  // بيانات الأداء اليومية
  const performanceData = [
    { date: "يوم 1", impressions: 2400, clicks: 240, conversions: 24, spend: 400 },
    { date: "يوم 2", impressions: 1398, clicks: 221, conversions: 22, spend: 300 },
    { date: "يوم 3", impressions: 9800, clicks: 229, conversions: 20, spend: 200 },
    { date: "يوم 4", impressions: 3908, clicks: 200, conversions: 18, spend: 278 },
    { date: "يوم 5", impressions: 4800, clicks: 218, conversions: 25, spend: 390 },
    { date: "يوم 6", impressions: 3800, clicks: 250, conversions: 30, spend: 450 },
    { date: "يوم 7", impressions: 4300, clicks: 210, conversions: 28, spend: 420 },
  ];

  // بيانات المنصات
  const platformData = [
    { platform: "Facebook", impressions: 12400, clicks: 2400, conversions: 240, ctr: 19.3 },
    { platform: "TikTok", impressions: 9800, clicks: 2210, conversions: 229, ctr: 22.5 },
    { platform: "Instagram", impressions: 8900, clicks: 2290, conversions: 220, ctr: 25.7 },
    { platform: "Google Ads", impressions: 7800, clicks: 2000, conversions: 180, ctr: 25.6 },
    { platform: "Snapchat", impressions: 6200, clicks: 1800, conversions: 150, ctr: 29.0 },
  ];

  // بيانات ROI
  const roiData = [
    { campaign: "حملة 1", spend: 500, revenue: 2500, roi: 400 },
    { campaign: "حملة 2", spend: 800, revenue: 3200, roi: 300 },
    { campaign: "حملة 3", spend: 1200, revenue: 4800, roi: 300 },
    { campaign: "حملة 4", spend: 600, revenue: 2400, roi: 300 },
    { campaign: "حملة 5", spend: 900, revenue: 4500, roi: 400 },
  ];

  // بيانات التحويل
  const conversionData = [
    { hour: "00:00", rate: 2.4 },
    { hour: "04:00", rate: 1.4 },
    { hour: "08:00", rate: 9.8 },
    { hour: "12:00", rate: 3.9 },
    { hour: "16:00", rate: 4.8 },
    { hour: "20:00", rate: 3.8 },
    { hour: "23:59", rate: 4.3 },
  ];

  const stats = [
    { label: "إجمالي المشاهدات", value: "45,231", change: "+12.5%", icon: "👁️" },
    { label: "إجمالي النقرات", value: "8,234", change: "+8.2%", icon: "🖱️" },
    { label: "معدل التحويل", value: "3.24%", change: "+2.1%", icon: "✅" },
    { label: "متوسط CPC", value: "$2.45", change: "-5.3%", icon: "💰" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">التحليلات والتقارير</h1>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">اليوم</SelectItem>
                <SelectItem value="7days">آخر 7 أيام</SelectItem>
                <SelectItem value="30days">آخر 30 يوم</SelectItem>
                <SelectItem value="90days">آخر 90 يوم</SelectItem>
                <SelectItem value="year">هذا العام</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحملات</SelectItem>
                <SelectItem value="campaign1">حملة 1</SelectItem>
                <SelectItem value="campaign2">حملة 2</SelectItem>
                <SelectItem value="campaign3">حملة 3</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              مرشحات إضافية
            </Button>

            <Button variant="outline" className="mr-auto">
              <Download className="h-4 w-4 mr-2" />
              تحميل التقرير
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs mt-2 ${stat.change.startsWith("+") ? "text-green-500" : "text-red-500"}`}>
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="performance">الأداء</TabsTrigger>
            <TabsTrigger value="platforms">المنصات</TabsTrigger>
            <TabsTrigger value="roi">العائد على الاستثمار</TabsTrigger>
            <TabsTrigger value="conversion">التحويلات</TabsTrigger>
          </TabsList>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle>أداء الحملات</CardTitle>
                <CardDescription>المشاهدات والنقرات والتحويلات</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="impressions"
                      stroke="#8b5cf6"
                      fillOpacity={1}
                      fill="url(#colorImpressions)"
                      name="المشاهدات"
                    />
                    <Area
                      type="monotone"
                      dataKey="clicks"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorClicks)"
                      name="النقرات"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Platforms Tab */}
          <TabsContent value="platforms">
            <Card>
              <CardHeader>
                <CardTitle>أداء المنصات</CardTitle>
                <CardDescription>مقارنة الأداء بين المنصات المختلفة</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={platformData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="platform" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="impressions" fill="#8b5cf6" name="المشاهدات" />
                    <Bar dataKey="clicks" fill="#3b82f6" name="النقرات" />
                    <Bar dataKey="conversions" fill="#10b981" name="التحويلات" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ROI Tab */}
          <TabsContent value="roi">
            <Card>
              <CardHeader>
                <CardTitle>العائد على الاستثمار</CardTitle>
                <CardDescription>مقارنة الإنفاق والعائد لكل حملة</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={roiData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="campaign" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="spend" fill="#ef4444" name="الإنفاق ($)" />
                    <Bar dataKey="revenue" fill="#10b981" name="العائد ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Conversion Tab */}
          <TabsContent value="conversion">
            <Card>
              <CardHeader>
                <CardTitle>معدل التحويل بالساعة</CardTitle>
                <CardDescription>توزيع التحويلات على مدار اليوم</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={conversionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="rate"
                      stroke="#8b5cf6"
                      name="معدل التحويل (%)"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Detailed Table */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>تفاصيل الحملات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-right p-3">الحملة</th>
                    <th className="text-right p-3">المشاهدات</th>
                    <th className="text-right p-3">النقرات</th>
                    <th className="text-right p-3">CTR</th>
                    <th className="text-right p-3">التحويلات</th>
                    <th className="text-right p-3">الإنفاق</th>
                    <th className="text-right p-3">CPC</th>
                  </tr>
                </thead>
                <tbody>
                  {platformData.map((row, i) => (
                    <tr key={i} className="border-b hover:bg-accent">
                      <td className="p-3">{row.platform}</td>
                      <td className="p-3">{row.impressions.toLocaleString()}</td>
                      <td className="p-3">{row.clicks.toLocaleString()}</td>
                      <td className="p-3">{row.ctr.toFixed(1)}%</td>
                      <td className="p-3">{row.conversions}</td>
                      <td className="p-3">${(row.impressions * 0.05).toFixed(2)}</td>
                      <td className="p-3">${((row.impressions * 0.05) / row.clicks).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
