import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const platformInfo = {
  tiktok: { name: "TikTok Ads", icon: "🎵", color: "bg-pink-500/10 text-pink-400 border-pink-500/20" },
  google_ads: { name: "Google Ads", icon: "🔍", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  snapchat: { name: "Snapchat Ads", icon: "👻", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
  facebook: { name: "Facebook Ads", icon: "📘", color: "bg-blue-600/10 text-blue-400 border-blue-600/20" },
  instagram: { name: "Instagram Ads", icon: "📷", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
  twitter: { name: "Twitter Ads", icon: "🐦", color: "bg-sky-500/10 text-sky-400 border-sky-500/20" },
  linkedin: { name: "LinkedIn Ads", icon: "💼", color: "bg-blue-700/10 text-blue-400 border-blue-700/20" },
  youtube: { name: "YouTube Ads", icon: "▶️", color: "bg-red-500/10 text-red-400 border-red-500/20" },
};

export default function Platforms() {
  const [open, setOpen] = useState(false);
  const [disconnectId, setDisconnectId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    platform: "",
    accountName: "",
    accessToken: "",
  });

  const { data: platforms, isLoading, refetch } = trpc.platforms.list.useQuery();
  
  const connectPlatform = trpc.platforms.connect.useMutation({
    onSuccess: () => {
      toast.success("تم ربط المنصة بنجاح");
      setOpen(false);
      setFormData({ platform: "", accountName: "", accessToken: "" });
      refetch();
    },
    onError: (error) => {
      toast.error("فشل ربط المنصة: " + error.message);
    },
  });

  const disconnectPlatform = trpc.platforms.disconnect.useMutation({
    onSuccess: () => {
      toast.success("تم فصل المنصة بنجاح");
      setDisconnectId(null);
      refetch();
    },
    onError: (error) => {
      toast.error("فشل فصل المنصة: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.platform || !formData.accountName) {
      toast.error("الرجاء ملء جميع الحقول المطلوبة");
      return;
    }
    connectPlatform.mutate({
      platform: formData.platform as any,
      accountName: formData.accountName,
      accessToken: formData.accessToken || undefined,
    });
  };

  const handleDisconnect = (platformId: number) => {
    disconnectPlatform.mutate({ platformId });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">المنصات الإعلانية</h1>
          <p className="text-muted-foreground mt-2">
            ربط وإدارة حساباتك على منصات التواصل الاجتماعي والإعلانات
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <Plus className="mr-2 h-4 w-4" />
              ربط منصة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>ربط منصة إعلانية</DialogTitle>
                <DialogDescription>
                  اربط حسابك على إحدى منصات الإعلانات لإدارة حملاتك
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="platform">المنصة *</Label>
                  <Select
                    value={formData.platform}
                    onValueChange={(value) => setFormData({ ...formData, platform: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر المنصة" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tiktok">🎵 TikTok Ads</SelectItem>
                      <SelectItem value="google_ads">🔍 Google Ads</SelectItem>
                      <SelectItem value="snapchat">👻 Snapchat Ads</SelectItem>
                      <SelectItem value="facebook">📘 Facebook Ads</SelectItem>
                      <SelectItem value="instagram">📷 Instagram Ads</SelectItem>
                      <SelectItem value="twitter">🐦 Twitter Ads</SelectItem>
                      <SelectItem value="linkedin">💼 LinkedIn Ads</SelectItem>
                      <SelectItem value="youtube">▶️ YouTube Ads</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountName">اسم الحساب *</Label>
                  <Input
                    id="accountName"
                    value={formData.accountName}
                    onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                    placeholder="مثال: شركتي للتسويق"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accessToken">رمز الوصول (اختياري)</Label>
                  <Input
                    id="accessToken"
                    type="password"
                    value={formData.accessToken}
                    onChange={(e) => setFormData({ ...formData, accessToken: e.target.value })}
                    placeholder="أدخل رمز الوصول API"
                  />
                  <p className="text-xs text-muted-foreground">
                    يمكنك إضافة رمز الوصول لاحقاً من إعدادات المنصة
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  إلغاء
                </Button>
                <Button type="submit" disabled={connectPlatform.isPending}>
                  {connectPlatform.isPending ? "جاري الربط..." : "ربط المنصة"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2 mt-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : platforms && platforms.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {platforms.map((platform) => {
            const info = platformInfo[platform.platform as keyof typeof platformInfo];
            return (
              <Card key={platform.id} className={`border ${info?.color || ""}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{info?.icon}</div>
                      <div>
                        <CardTitle className="text-lg">{info?.name || platform.platform}</CardTitle>
                        <CardDescription className="mt-1">
                          {platform.accountName}
                        </CardDescription>
                      </div>
                    </div>
                    {platform.isActive ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => toast.info("ميزة الإعدادات قريباً")}
                    >
                      الإعدادات
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDisconnectId(platform.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="text-6xl mb-4">🔗</div>
            <h3 className="text-xl font-semibold mb-2">لا توجد منصات مربوطة</h3>
            <p className="text-muted-foreground mb-6 text-center max-w-md">
              اربط حساباتك على منصات الإعلانات لبدء إدارة حملاتك من مكان واحد
            </p>
            <Button onClick={() => setOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              ربط منصة جديدة
            </Button>
          </CardContent>
        </Card>
      )}

      <AlertDialog open={disconnectId !== null} onOpenChange={(open) => !open && setDisconnectId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>فصل المنصة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من فصل هذه المنصة؟ سيتم حذف جميع البيانات المرتبطة بها.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => disconnectId && handleDisconnect(disconnectId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              فصل المنصة
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
