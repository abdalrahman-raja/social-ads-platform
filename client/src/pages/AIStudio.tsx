import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Copy, RefreshCw, Download, Zap } from "lucide-react";
import { toast } from "sonner";

export default function AIStudio() {
  const [activeTab, setActiveTab] = useState("text");
  const [loading, setLoading] = useState(false);

  // Text Generation
  const [textInput, setTextInput] = useState("");
  const [textOutput, setTextOutput] = useState("");
  const [textTone, setTextTone] = useState("professional");
  const [textLength, setTextLength] = useState("medium");

  // Image Generation
  const [imagePrompt, setImagePrompt] = useState("");
  const [imageStyle, setImageStyle] = useState("modern");
  const [imageSize, setImageSize] = useState("1024x1024");

  // Title Generation
  const [titleInput, setTitleInput] = useState("");
  const [generatedTitles, setGeneratedTitles] = useState<string[]>([]);

  const handleGenerateText = async () => {
    if (!textInput.trim()) {
      toast.error("يرجى إدخال نص");
      return;
    }
    setLoading(true);
    // محاكاة توليد النص
    setTimeout(() => {
      setTextOutput(
        `محتوى محسّن بنبرة ${textTone} وبطول ${textLength}:\n\n${textInput}\n\nهذا محتوى محسّن بالذكاء الاصطناعي يتناسب مع احتياجاتك.`
      );
      setLoading(false);
      toast.success("تم توليد المحتوى بنجاح");
    }, 2000);
  };

  const handleGenerateTitles = async () => {
    if (!titleInput.trim()) {
      toast.error("يرجى إدخال الموضوع");
      return;
    }
    setLoading(true);
    // محاكاة توليد العناوين
    setTimeout(() => {
      setGeneratedTitles([
        `عنوان جذاب عن ${titleInput}`,
        `${titleInput} - الدليل الشامل`,
        `كيفية الاستفادة من ${titleInput}`,
        `أفضل طرق ${titleInput}`,
        `${titleInput} - نصائح احترافية`,
      ]);
      setLoading(false);
      toast.success("تم توليد العناوين بنجاح");
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("تم النسخ إلى الحافظة");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">استوديو الذكاء الاصطناعي</h1>
          </div>
          <p className="text-muted-foreground">
            أنشئ محتوى إعلاني احترافي بمساعدة الذكاء الاصطناعي
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="text">توليد النصوص</TabsTrigger>
            <TabsTrigger value="titles">توليد العناوين</TabsTrigger>
            <TabsTrigger value="images">توليد الصور</TabsTrigger>
            <TabsTrigger value="keywords">الكلمات المفتاحية</TabsTrigger>
          </TabsList>

          {/* Text Generation Tab */}
          <TabsContent value="text">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Input */}
              <Card>
                <CardHeader>
                  <CardTitle>إدخال النص</CardTitle>
                  <CardDescription>أدخل النص الذي تريد تحسينه</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>النص الأصلي</Label>
                    <Textarea
                      placeholder="أدخل النص الذي تريد تحسينه..."
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      className="min-h-[200px]"
                    />
                  </div>

                  <div>
                    <Label>النبرة</Label>
                    <Select value={textTone} onValueChange={setTextTone}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">احترافية</SelectItem>
                        <SelectItem value="casual">غير رسمية</SelectItem>
                        <SelectItem value="persuasive">إقناعية</SelectItem>
                        <SelectItem value="friendly">ودية</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>الطول</Label>
                    <Select value={textLength} onValueChange={setTextLength}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">قصير</SelectItem>
                        <SelectItem value="medium">متوسط</SelectItem>
                        <SelectItem value="long">طويل</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={handleGenerateText}
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        جاري التوليد...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        توليد محتوى
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Output */}
              <Card>
                <CardHeader>
                  <CardTitle>المحتوى المُحسّن</CardTitle>
                  <CardDescription>النص المحسّن بالذكاء الاصطناعي</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {textOutput ? (
                    <>
                      <Textarea
                        value={textOutput}
                        readOnly
                        className="min-h-[200px]"
                      />
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => copyToClipboard(textOutput)}
                          className="flex-1"
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          نسخ
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setTextOutput("")}
                          className="flex-1"
                        >
                          <RefreshCw className="h-4 w-4 mr-2" />
                          إعادة
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                      سيظهر المحتوى المُحسّن هنا
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Titles Generation Tab */}
          <TabsContent value="titles">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Input */}
              <Card>
                <CardHeader>
                  <CardTitle>توليد العناوين</CardTitle>
                  <CardDescription>أنشئ عناوين جذابة لإعلاناتك</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>الموضوع أو المنتج</Label>
                    <Input
                      placeholder="مثال: تطبيق إدارة المشاريع"
                      value={titleInput}
                      onChange={(e) => setTitleInput(e.target.value)}
                    />
                  </div>

                  <Button
                    onClick={handleGenerateTitles}
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        جاري التوليد...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        توليد عناوين
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Output */}
              <Card>
                <CardHeader>
                  <CardTitle>العناوين المقترحة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {generatedTitles.length > 0 ? (
                      generatedTitles.map((title, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent"
                        >
                          <p>{title}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(title)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    ) : (
                      <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                        ستظهر العناوين المقترحة هنا
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Images Generation Tab */}
          <TabsContent value="images">
            <Card>
              <CardHeader>
                <CardTitle>توليد الصور</CardTitle>
                <CardDescription>أنشئ صوراً احترافية بالذكاء الاصطناعي</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>وصف الصورة</Label>
                    <Textarea
                      placeholder="صف الصورة التي تريدها..."
                      value={imagePrompt}
                      onChange={(e) => setImagePrompt(e.target.value)}
                      className="min-h-[120px]"
                    />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>الأسلوب</Label>
                      <Select value={imageStyle} onValueChange={setImageStyle}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="modern">حديث</SelectItem>
                          <SelectItem value="professional">احترافي</SelectItem>
                          <SelectItem value="artistic">فني</SelectItem>
                          <SelectItem value="minimalist">بسيط</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>الحجم</Label>
                      <Select value={imageSize} onValueChange={setImageSize}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="512x512">512x512</SelectItem>
                          <SelectItem value="1024x1024">1024x1024</SelectItem>
                          <SelectItem value="1024x768">1024x768</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="w-full" disabled={loading}>
                      {loading ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          جاري التوليد...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          توليد صورة
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <div className="mt-6 p-8 border-2 border-dashed rounded-lg flex items-center justify-center min-h-[300px] bg-muted/50">
                  <div className="text-center">
                    <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">ستظهر الصورة المولدة هنا</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Keywords Tab */}
          <TabsContent value="keywords">
            <Card>
              <CardHeader>
                <CardTitle>الكلمات المفتاحية</CardTitle>
                <CardDescription>اكتشف أفضل الكلمات المفتاحية لحملتك</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Input placeholder="أدخل موضوع أو منتجك..." />
                  <Button className="w-full">
                    <Sparkles className="h-4 w-4 mr-2" />
                    اكتشف الكلمات المفتاحية
                  </Button>
                  <div className="mt-6 space-y-2">
                    {[
                      "كلمة مفتاحية 1",
                      "كلمة مفتاحية 2",
                      "كلمة مفتاحية 3",
                    ].map((keyword, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <span>{keyword}</span>
                        <Button variant="ghost" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
