import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Users, Plus, Trash2, Edit2, Mail, Shield, User } from "lucide-react";
import { toast } from "sonner";

export default function TeamManagement() {
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: "أحمد محمد",
      email: "ahmed@example.com",
      role: "admin",
      joinedDate: "2024-01-15",
      status: "active",
    },
    {
      id: 2,
      name: "فاطمة علي",
      email: "fatima@example.com",
      role: "editor",
      joinedDate: "2024-01-20",
      status: "active",
    },
    {
      id: 3,
      name: "محمود حسن",
      email: "mahmoud@example.com",
      role: "viewer",
      joinedDate: "2024-02-01",
      status: "active",
    },
  ]);

  const [newMember, setNewMember] = useState({ email: "", role: "editor" });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddMember = () => {
    if (!newMember.email) {
      toast.error("يرجى إدخال البريد الإلكتروني");
      return;
    }

    const member = {
      id: teamMembers.length + 1,
      name: newMember.email.split("@")[0],
      email: newMember.email,
      role: newMember.role as "admin" | "editor" | "viewer",
      joinedDate: new Date().toISOString().split("T")[0],
      status: "pending" as const,
    };

    setTeamMembers([...teamMembers, member]);
    setNewMember({ email: "", role: "editor" });
    setIsDialogOpen(false);
    toast.success("تم إرسال دعوة للعضو الجديد");
  };

  const handleRemoveMember = (id: number) => {
    setTeamMembers(teamMembers.filter((m) => m.id !== id));
    toast.success("تم حذف العضو");
  };

  const getRoleLabel = (role: string) => {
    const roles: Record<string, string> = {
      admin: "مسؤول",
      editor: "محرر",
      viewer: "مشاهد",
    };
    return roles[role] || role;
  };

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      admin: "bg-red-500/10 text-red-500",
      editor: "bg-blue-500/10 text-blue-500",
      viewer: "bg-gray-500/10 text-gray-500",
    };
    return colors[role] || "bg-gray-500/10 text-gray-500";
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Shield className="h-4 w-4" />;
      case "editor":
        return <Edit2 className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <h1 className="text-4xl font-bold">إدارة الفريق</h1>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  إضافة عضو جديد
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>إضافة عضو جديد</DialogTitle>
                  <DialogDescription>
                    أرسل دعوة لعضو جديد للانضمام إلى فريقك
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>البريد الإلكتروني</Label>
                    <Input
                      type="email"
                      placeholder="example@email.com"
                      value={newMember.email}
                      onChange={(e) =>
                        setNewMember({ ...newMember, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label>الدور</Label>
                    <Select
                      value={newMember.role}
                      onValueChange={(value) =>
                        setNewMember({ ...newMember, role: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">مسؤول</SelectItem>
                        <SelectItem value="editor">محرر</SelectItem>
                        <SelectItem value="viewer">مشاهد</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleAddMember} className="w-full">
                    إرسال الدعوة
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <p className="text-muted-foreground">
            إدارة أعضاء الفريق والأدوار والأذونات
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                إجمالي الأعضاء
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{teamMembers.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                الأعضاء النشطون
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {teamMembers.filter((m) => m.status === "active").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                الدعوات المعلقة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {teamMembers.filter((m) => m.status === "pending").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Members Table */}
        <Card>
          <CardHeader>
            <CardTitle>أعضاء الفريق</CardTitle>
            <CardDescription>قائمة جميع أعضاء فريقك</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      {member.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Mail className="h-3 w-3" />
                        {member.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${getRoleColor(
                          member.role
                        )}`}
                      >
                        {getRoleIcon(member.role)}
                        {getRoleLabel(member.role)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          member.status === "active"
                            ? "bg-green-500/10 text-green-500"
                            : "bg-yellow-500/10 text-yellow-500"
                        }`}
                      >
                        {member.status === "active" ? "نشط" : "معلق"}
                      </span>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      {new Date(member.joinedDate).toLocaleDateString("ar-SA")}
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveMember(member.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Roles and Permissions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>الأدوار والأذونات</CardTitle>
            <CardDescription>تفاصيل الأدوار المختلفة والأذونات المرتبطة بها</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  role: "مسؤول",
                  permissions: [
                    "إدارة الفريق",
                    "إدارة الحملات",
                    "عرض التقارير",
                    "إدارة الإعدادات",
                  ],
                },
                {
                  role: "محرر",
                  permissions: [
                    "إنشاء وتعديل الحملات",
                    "عرض التقارير",
                    "إدارة المحتوى",
                  ],
                },
                {
                  role: "مشاهد",
                  permissions: ["عرض الحملات", "عرض التقارير"],
                },
              ].map((item, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">{item.role}</h3>
                  <ul className="space-y-1">
                    {item.permissions.map((permission, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {permission}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity Log */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>سجل النشاط</CardTitle>
            <CardDescription>آخر الأنشطة في الفريق</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: "تم إضافة عضو جديد",
                  user: "أحمد محمد",
                  time: "منذ ساعة",
                },
                {
                  action: "تم تعديل الحملة",
                  user: "فاطمة علي",
                  time: "منذ ساعتين",
                },
                {
                  action: "تم عرض التقرير",
                  user: "محمود حسن",
                  time: "منذ 3 ساعات",
                },
              ].map((activity, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">بواسطة {activity.user}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
