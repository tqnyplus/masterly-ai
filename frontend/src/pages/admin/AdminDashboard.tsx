import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck, Users, FileText, Activity, UserPlus, Bell,
  Trash2
} from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { addNotification } from "../../components/notifications/NotificationBell";
import ActivityFeed from "../../components/dashboard/ActivityFeed";

interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  created_date: string;
}

function getUsers(): ManagedUser[] {
  const stored = localStorage.getItem("masterly_users");
  if (stored) return JSON.parse(stored);
  const defaults: ManagedUser[] = [
    { id: "1", name: "محمد أحمد", email: "mohamed@masterly.ai", role: "admin", created_date: "2024-01-15" },
    { id: "2", name: "أحمد علي", email: "ahmed@masterly.ai", role: "member", created_date: "2024-02-20" },
    { id: "3", name: "سارة محمود", email: "sara@masterly.ai", role: "member", created_date: "2024-03-10" },
  ];
  localStorage.setItem("masterly_users", JSON.stringify(defaults));
  return defaults;
}

function saveUsers(users: ManagedUser[]) {
  localStorage.setItem("masterly_users", JSON.stringify(users));
}

const tabs = [
  { id: "overview", label: "نظرة عامة", icon: Activity },
  { id: "users", label: "المستخدمون", icon: Users },
  { id: "activity", label: "سجل النشاط", icon: Activity },
  { id: "invite", label: "دعوة عضو", icon: UserPlus },
  { id: "notification", label: "إرسال إشعار", icon: Bell },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [users, setUsers] = useState(getUsers);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("member");
  const [notifTitle, setNotifTitle] = useState("");
  const [notifMessage, setNotifMessage] = useState("");
  const [notifType, setNotifType] = useState<"info" | "success" | "achievement" | "admin">("info");

  if (user?.role !== "admin") {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <ShieldCheck size={48} className="mx-auto mb-3 opacity-50" />
        <p className="text-lg font-medium">غير مصرح</p>
        <p className="text-sm">هذه الصفحة للمسؤولين فقط</p>
      </div>
    );
  }

  const articles = JSON.parse(localStorage.getItem("masterly_articles") || "[]");

  const handleDeleteUser = (id: string) => {
    const updated = users.filter((u) => u.id !== id);
    saveUsers(updated);
    setUsers(updated);
  };

  const handleToggleRole = (id: string) => {
    const updated = users.map((u) =>
      u.id === id ? { ...u, role: u.role === "admin" ? "member" : "admin" } : u
    );
    saveUsers(updated);
    setUsers(updated);
  };

  const handleInvite = () => {
    if (!inviteEmail) return;
    const newUser: ManagedUser = {
      id: Date.now().toString(),
      name: inviteEmail.split("@")[0],
      email: inviteEmail,
      role: inviteRole,
      created_date: new Date().toISOString().split("T")[0],
    };
    const updated = [...users, newUser];
    saveUsers(updated);
    setUsers(updated);
    setInviteEmail("");
  };

  const handleSendNotification = () => {
    if (!notifTitle || !notifMessage) return;
    addNotification({ title: notifTitle, message: notifMessage, type: notifType });
    setNotifTitle("");
    setNotifMessage("");
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ShieldCheck size={24} className="text-purple-500" />
          لوحة تحكم الأدمن
        </h1>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto bg-muted rounded-xl p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Users size={32} className="mx-auto mb-2 text-blue-500" />
              <p className="text-3xl font-bold">{users.length}</p>
              <p className="text-sm text-muted-foreground">المستخدمون</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <FileText size={32} className="mx-auto mb-2 text-green-500" />
              <p className="text-3xl font-bold">{articles.length}</p>
              <p className="text-sm text-muted-foreground">المقالات</p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <Activity size={32} className="mx-auto mb-2 text-orange-500" />
              <p className="text-3xl font-bold">{users.filter((u) => u.role === "admin").length}</p>
              <p className="text-sm text-muted-foreground">المسؤولون</p>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-right p-3 font-medium">الاسم</th>
                    <th className="text-right p-3 font-medium">البريد</th>
                    <th className="text-right p-3 font-medium">الدور</th>
                    <th className="text-right p-3 font-medium">تاريخ الانضمام</th>
                    <th className="text-right p-3 font-medium">إجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-border hover:bg-muted/30">
                      <td className="p-3 font-medium">{u.name}</td>
                      <td className="p-3 text-muted-foreground">{u.email}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          u.role === "admin" ? "bg-purple-500/10 text-purple-600" : "bg-blue-500/10 text-blue-600"
                        }`}>
                          {u.role === "admin" ? "مسؤول" : "عضو"}
                        </span>
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {new Date(u.created_date).toLocaleDateString("ar-EG")}
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleToggleRole(u.id)}
                            className="px-2 py-1 rounded text-xs bg-muted hover:bg-muted-foreground/10"
                          >
                            تغيير الدور
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-1 rounded text-red-500 hover:bg-red-500/10"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "activity" && <ActivityFeed limit={30} />}

        {activeTab === "invite" && (
          <div className="bg-card rounded-xl border border-border p-6 max-w-md space-y-4">
            <h3 className="font-bold text-lg">دعوة عضو جديد</h3>
            <div>
              <label className="block text-sm font-medium mb-1.5">البريد الإلكتروني</label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">الدور</label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none"
              >
                <option value="member">عضو</option>
                <option value="admin">مسؤول</option>
              </select>
            </div>
            <button
              onClick={handleInvite}
              disabled={!inviteEmail}
              className="w-full px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
            >
              إرسال الدعوة
            </button>
          </div>
        )}

        {activeTab === "notification" && (
          <div className="bg-card rounded-xl border border-border p-6 max-w-md space-y-4">
            <h3 className="font-bold text-lg">إرسال إشعار</h3>
            <div>
              <label className="block text-sm font-medium mb-1.5">العنوان</label>
              <input
                type="text"
                value={notifTitle}
                onChange={(e) => setNotifTitle(e.target.value)}
                placeholder="عنوان الإشعار"
                className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">الرسالة</label>
              <textarea
                value={notifMessage}
                onChange={(e) => setNotifMessage(e.target.value)}
                placeholder="محتوى الإشعار"
                rows={3}
                className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">النوع</label>
              <select
                value={notifType}
                onChange={(e) => setNotifType(e.target.value as typeof notifType)}
                className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none"
              >
                <option value="info">معلومات</option>
                <option value="success">نجاح</option>
                <option value="achievement">إنجاز</option>
                <option value="admin">إداري</option>
              </select>
            </div>
            <button
              onClick={handleSendNotification}
              disabled={!notifTitle || !notifMessage}
              className="w-full px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
            >
              إرسال الإشعار
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
