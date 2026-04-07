import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Shield, Save, Check } from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { getXP, getCurrentLevel } from "../../lib/gamification";
import XPBar from "../../components/gamification/XPBar";
import AdBanner from "../../components/ads/AdBanner";

export default function UserProfile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [saved, setSaved] = useState(false);
  const xp = getXP();
  const level = getCurrentLevel();

  const handleSave = () => {
    updateProfile({ name });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const articles = JSON.parse(localStorage.getItem("masterly_articles") || "[]");

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold mb-1">الملف الشخصي</h1>
        <p className="text-sm text-muted-foreground">إدارة بيانات حسابك</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-xl border border-border p-6"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <User size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
              <Shield size={10} />
              {user?.role === "admin" ? "مسؤول" : "عضو"}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">الاسم</label>
            <div className="relative">
              <User size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pr-10 pl-4 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">البريد الإلكتروني</label>
            <div className="relative">
              <Mail size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full pr-10 pl-4 py-2.5 rounded-lg bg-muted border border-border text-sm opacity-60 cursor-not-allowed"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              saved
                ? "bg-green-500 text-white"
                : "bg-primary text-white hover:bg-primary/90"
            }`}
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? "تم الحفظ" : "حفظ التغييرات"}
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-xl border border-border p-6"
      >
        <h3 className="font-bold text-lg mb-4">الإحصائيات</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 rounded-lg bg-muted">
            <p className="text-2xl font-bold text-primary">{xp}</p>
            <p className="text-xs text-muted-foreground">نقاط XP</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted">
            <p className="text-2xl font-bold text-primary">{level.name}</p>
            <p className="text-xs text-muted-foreground">المستوى</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted">
            <p className="text-2xl font-bold text-primary">{articles.length}</p>
            <p className="text-xs text-muted-foreground">مقالات</p>
          </div>
        </div>
        <XPBar />
      </motion.div>

      {/* Footer Ad */}
      <AdBanner position="footer" page="profile" className="flex justify-center" />
    </div>
  );
}
