import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Image as ImageIcon, FileText, Wand2 } from "lucide-react";
import { toast } from "sonner";

export default function AIContent() {
  const [textPrompt, setTextPrompt] = useState("");
  const [imagePrompt, setImagePrompt] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [generatedImage, setGeneratedImage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateText = async () => {
    if (!textPrompt.trim()) {
      toast.error("الرجاء إدخال وصف للمحتوى");
      return;
    }
    
    setIsGenerating(true);
    try {
      // سيتم دمج الذكاء الاصطناعي لاحقاً
      await new Promise(resolve => setTimeout(resolve, 2000));
      setGeneratedText("هذا نص تجريبي تم إنشاؤه بالذكاء الاصطناعي. سيتم دمج خدمة الذكاء الاصطناعي الفعلية قريباً.");
      toast.success("تم إنشاء النص بنجاح");
    } catch (error) {
      toast.error("فشل إنشاء النص");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!imagePrompt.trim()) {
      toast.error("الرجاء إدخال وصف للصورة");
      return;
    }
    
    setIsGenerating(true);
    try {
      // سيتم دمج الذكاء الاصطناعي لاحقاً
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success("سيتم دمج توليد الصور قريباً");
    } catch (error) {
      toast.error("فشل إنشاء الصورة");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">إنشاء المحتوى بالذكاء الاصطناعي</h1>
        <p className="text-muted-foreground mt-2">
          استخدم الذكاء الاصطناعي لإنشاء نصوص وصور إعلانية احترافية
        </p>
      </div>

      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="text">
            <FileText className="h-4 w-4 mr-2" />
            نصوص الإعلانات
          </TabsTrigger>
          <TabsTrigger value="image">
            <ImageIcon className="h-4 w-4 mr-2" />
            الصور
          </TabsTrigger>
          <TabsTrigger value="landing">
            <Wand2 className="h-4 w-4 mr-2" />
            صفحات الهبوط
          </TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>إنشاء نص إعلاني</CardTitle>
                <CardDescription>
                  اكتب وصفاً لمنتجك أو خدمتك ودع الذكاء الاصطناعي يُنشئ نصاً إعلانياً جذاباً
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="text-prompt">وصف المنتج أو الخدمة</Label>
                  <Textarea
                    id="text-prompt"
                    value={textPrompt}
                    onChange={(e) => setTextPrompt(e.target.value)}
                    placeholder="مثال: تطبيق جوال لتوصيل الطعام يوفر خدمة سريعة وموثوقة مع خصومات يومية..."
                    rows={6}
                  />
                </div>
                <Button 
                  onClick={handleGenerateText} 
                  disabled={isGenerating}
                  className="w-full"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  {isGenerating ? "جاري الإنشاء..." : "إنشاء النص"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>النص المُنشأ</CardTitle>
                <CardDescription>
                  النص الإعلاني الذي تم إنشاؤه بواسطة الذكاء الاصطناعي
                </CardDescription>
              </CardHeader>
              <CardContent>
                {generatedText ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="whitespace-pre-wrap">{generatedText}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          navigator.clipboard.writeText(generatedText);
                          toast.success("تم النسخ إلى الحافظة");
                        }}
                      >
                        نسخ
                      </Button>
                      <Button variant="outline">
                        حفظ
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Sparkles className="h-12 w-12 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">
                      سيظهر النص المُنشأ هنا
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="image" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>إنشاء صورة إعلانية</CardTitle>
                <CardDescription>
                  صف الصورة التي تريدها ودع الذكاء الاصطناعي يُنشئها لك
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="image-prompt">وصف الصورة</Label>
                  <Textarea
                    id="image-prompt"
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    placeholder="مثال: صورة احترافية لهاتف ذكي حديث على خلفية زرقاء متدرجة مع إضاءة ناعمة..."
                    rows={6}
                  />
                </div>
                <Button 
                  onClick={handleGenerateImage} 
                  disabled={isGenerating}
                  className="w-full"
                >
                  <ImageIcon className="mr-2 h-4 w-4" />
                  {isGenerating ? "جاري الإنشاء..." : "إنشاء الصورة"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>الصورة المُنشأة</CardTitle>
                <CardDescription>
                  الصورة التي تم إنشاؤها بواسطة الذكاء الاصطناعي
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed rounded-lg">
                  <ImageIcon className="h-12 w-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">
                    ستظهر الصورة المُنشأة هنا
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    (سيتم دمج توليد الصور قريباً)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="landing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>إنشاء صفحة هبوط بالذكاء الاصطناعي</CardTitle>
              <CardDescription>
                صف صفحة الهبوط التي تريدها ودع الذكاء الاصطناعي يُنشئها لك
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Wand2 className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">قريباً</h3>
                <p className="text-muted-foreground max-w-md">
                  سيتم إضافة ميزة إنشاء صفحات الهبوط بالذكاء الاصطناعي قريباً
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
