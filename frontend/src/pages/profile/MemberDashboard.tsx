import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User, Zap, FileText, Type, Wrench, Flame,
  PenTool, Trophy, Settings, ShieldCheck
} from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { getXP, getCurrentLevel, getStreak } from "../../lib/gamification";
import { getAllFavorites } from "../../lib/useFavorite";
import XPBar from "../../components/gamification/XPBar";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import AdBanner from "../../components/ads/AdBanner";

interface Article {
  id: string;
  title: string;
  status: string;
  created_date?: string;
  word_count?: number;
}

function getArticles(): Article[] {
  try { return JSON.parse(localStorage.getItem("masterly_articles") || "[]"); }
  catch { return []; }
}

const statusLabels: Record<string, { label: string; color: string }> = {
  draft: { label: "مسودة", color: "text-yellow-600" },
  published: { label: "منشور", color: "text-green-600" },
  scheduled: { label: "مجدول", color: "text-blue-600" },
};

export default function MemberDashboard() {
  const { user } = useAuth();
  const xp = getXP();
  const level = getCurrentLevel();
  const streak = getStreak();
  const articles = getArticles();
  const totalWords = articles.reduce((sum, a) => sum + (a.word_count || 0), 0);
  const favs = getAllFavorites();

  const quickLinks = [
    { to: "/tools/ai-articles/article-generator", label: "مولد المقالات", icon: PenTool, color: "from-blue-500 to-indigo-500" },
    { to: "/tools/content", label: "الأدوات", icon: Wrench, color: "from-purple-500 to-violet-500" },
    { to: "/favorites", label: "الإنجازات", icon: Trophy, color: "from-yellow-500 to-orange-500" },
    { to: "/profile", label: "الإعدادات", icon: Settings, color: "from-gray-500 to-gray-600" },
  ];

  const stats = [
    { label: "إجمالي XP", value: xp, icon: Zap, color: "from-yellow-500 to-orange-500" },
    { label: "المقالات", value: articles.length, icon: FileText, color: "from-blue-500 to-indigo-500" },
    { label: "الكلمات", value: totalWords, icon: Type, color: "from-purple-500 to-violet-500" },
    { label: "الأدوات المفضلة", value: favs.length, icon: Wrench, color: "from-cyan-500 to-teal-500" },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-l from-primary via-indigo-500 to-accent rounded-2xl p-6 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <div className="flex items-center gap-4 text-sm opacity-80 mt-1">
              <span>{level.name}</span>
              <span>•</span>
              <span>{xp} XP</span>
              {streak > 0 && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Flame size={14} />
                    {streak} يوم متتالي
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* XP Bar */}
      <XPBar />

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl border border-border p-4"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center mb-2`}>
              <s.icon size={20} className="text-white" />
            </div>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {quickLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${link.color} flex items-center justify-center`}>
              <link.icon size={18} className="text-white" />
            </div>
            <span className="text-sm font-medium">{link.label}</span>
          </Link>
        ))}
      </div>

      {/* Recent Articles */}
      <div className="bg-card rounded-xl border border-border p-4">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <FileText size={18} />
          آخر المقالات
        </h3>
        {articles.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">لا توجد مقالات بعد</p>
        ) : (
          <div className="space-y-2">
            {articles.slice(0, 5).map((article) => (
              <div key={article.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50">
                <div>
                  <p className="text-sm font-medium">{article.title}</p>
                  {article.created_date && (
                    <p className="text-xs text-muted-foreground">
                      {new Date(article.created_date).toLocaleDateString("ar-EG")}
                    </p>
                  )}
                </div>
                <span className={`text-xs font-medium ${statusLabels[article.status]?.color || ""}`}>
                  {statusLabels[article.status]?.label || article.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Between sections Ad */}
      <AdBanner position="between-sections" page="member-dashboard" className="flex justify-center" />

      {/* Activity Feed */}
      <ActivityFeed limit={10} />

      {/* Footer Ad */}
      <AdBanner position="footer" page="member-dashboard" className="flex justify-center" />

      {/* Admin Link */}
      {user?.role === "admin" && (
        <Link
          to="/admin"
          className="flex items-center gap-3 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition-colors"
        >
          <ShieldCheck size={20} className="text-purple-500" />
          <span className="font-medium text-sm">لوحة تحكم الأدمن</span>
        </Link>
      )}
    </div>
  );
}
