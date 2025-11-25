import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Settings as SettingsIcon, Lock, Bell, Code, Zap, Save } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const [settings, setSettings] = useState({
    companyName: "منصة الإعلانات الذكية",
    email: "contact@example.com",
    phone: "+966501234567",
    website: "https://example.com",
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
    privacy: {
      twoFactor: true,
      dataCollection: true,
    },
  });

  const [apiKeys, setApiKeys] = useState({
    stripe: "sk_test_****",
    openai: "sk_****",
    facebook: "****",
  });

  const handleSave = () => {
    toast.success("تم حفظ الإعدادات بنجاح");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <SettingsIcon className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">الإعدادات</h1>
          </div>
          <p className="text-muted-foreground">إدارة إعدادات الحساب والتكاملات</p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">عام</TabsTrigger>
            <TabsTrigger value="notifications">التنبيهات</TabsTrigger>
            <TabsTrigger value="security">الأمان</TabsTrigger>
            <TabsTrigger value="integrations">التكاملات</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات عامة</CardTitle>
                <CardDescription>معلومات الحساب والشركة</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>اسم الشركة</Label>
                  <Input
                    value={settings.companyName}
                    onChange={(e) =>
                      setSettings({ ...settings, companyName: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>البريد الإلكتروني</Label>
                  <Input
                    type="email"
                    value={settings.email}
                    onChange={(e) =>
                      setSettings({ ...settings, email: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>رقم الهاتف</Label>
                  <Input
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>الموقع الإلكتروني</Label>
                  <Input
                    value={settings.website}
                    onChange={(e) =>
                      setSettings({ ...settings, website: e.target.value })
                    }
                  />
                </div>

                <Button onClick={handleSave} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  حفظ التغييرات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  إعدادات التنبيهات
                </CardTitle>
                <CardDescription>تحكم في كيفية تلقيك للإشعارات</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">إشعارات البريد الإلكتروني</p>
                    <p className="text-sm text-muted-foreground">
                      استقبل التنبيهات عبر البريد الإلكتروني
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.email}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, email: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">إشعارات الرسائل النصية</p>
                    <p className="text-sm text-muted-foreground">
                      استقبل التنبيهات عبر الرسائل النصية
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.sms}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, sms: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">إشعارات الويب</p>
                    <p className="text-sm text-muted-foreground">
                      استقبل إشعارات الويب المباشرة
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.push}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, push: checked },
                      })
                    }
                  />
                </div>

                <Button onClick={handleSave} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  حفظ التغييرات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  إعدادات الأمان
                </CardTitle>
                <CardDescription>حماية حسابك والبيانات الخاصة بك</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">المصادقة الثنائية</p>
                    <p className="text-sm text-muted-foreground">
                      تفعيل المصادقة الثنائية لحماية إضافية
                    </p>
                  </div>
                  <Switch
                    checked={settings.privacy.twoFactor}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        privacy: { ...settings.privacy, twoFactor: checked },
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">جمع البيانات</p>
                    <p className="text-sm text-muted-foreground">
                      السماح بجمع البيانات لتحسين الخدمة
                    </p>
                  </div>
                  <Switch
                    checked={settings.privacy.dataCollection}
                    onCheckedChange={(checked) =>
                      setSettings({
                        ...settings,
                        privacy: { ...settings.privacy, dataCollection: checked },
                      })
                    }
                  />
                </div>

                <div className="p-4 border rounded-lg bg-red-500/5">
                  <p className="font-medium mb-2">منطقة الخطر</p>
                  <Button variant="destructive" className="w-full">
                    حذف الحساب نهائياً
                  </Button>
                </div>

                <Button onClick={handleSave} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  حفظ التغييرات
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integrations */}
          <TabsContent value="integrations">
            <div className="space-y-6">
              {/* Stripe Integration */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Stripe
                  </CardTitle>
                  <CardDescription>إدارة المدفوعات والاشتراكات</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>مفتاح Stripe API</Label>
                    <div className="flex gap-2">
                      <Input
                        type="password"
                        value={apiKeys.stripe}
                        readOnly
                        className="flex-1"
                      />
                      <Button variant="outline">تحديث</Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    آخر تحديث: 2024-01-15
                  </p>
                </CardContent>
              </Card>

              {/* OpenAI Integration */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    OpenAI
                  </CardTitle>
                  <CardDescription>الذكاء الاصطناعي وتوليد المحتوى</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>مفتاح OpenAI API</Label>
                    <div className="flex gap-2">
                      <Input
                        type="password"
                        value={apiKeys.openai}
                        readOnly
                        className="flex-1"
                      />
                      <Button variant="outline">تحديث</Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    آخر تحديث: 2024-01-14
                  </p>
                </CardContent>
              </Card>

              {/* Facebook Integration */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Facebook Ads
                  </CardTitle>
                  <CardDescription>إدارة حملات Facebook الإعلانية</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>رمز الوصول</Label>
                    <div className="flex gap-2">
                      <Input
                        type="password"
                        value={apiKeys.facebook}
                        readOnly
                        className="flex-1"
                      />
                      <Button variant="outline">تحديث</Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    آخر تحديث: 2024-01-13
                  </p>
                </CardContent>
              </Card>

              {/* Webhooks */}
              <Card>
                <CardHeader>
                  <CardTitle>Webhooks</CardTitle>
                  <CardDescription>إدارة الاتصالات والأحداث</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>عنوان URL للـ Webhook</Label>
                    <Input
                      value="https://api.example.com/webhooks"
                      readOnly
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الأحداث المشترك فيها</Label>
                    <Textarea
                      value="payment.succeeded, subscription.created, invoice.paid"
                      readOnly
                      className="min-h-[100px]"
                    />
                  </div>
                  <Button className="w-full">اختبار الـ Webhook</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
