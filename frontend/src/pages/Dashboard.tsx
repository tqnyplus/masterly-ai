import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, FileText, PenTool, Code2, Image } from "lucide-react";
import { useAuth } from "../lib/AuthContext";
import StatsGrid from "../components/dashboard/StatsGrid";
import QuickTools from "../components/dashboard/QuickTools";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import XPBar from "../components/gamification/XPBar";
import Achievements from "../components/gamification/Achievements";
import AdBanner from "../components/ads/AdBanner";

const quickActions = [
  { to: "/tools/ai-articles/article-generator", label: "مقال جديد", icon: FileText, color: "bg-blue-500" },
  { to: "/tools/content", label: "أدوات المحتوى", icon: PenTool, color: "bg-purple-500" },
  { to: "/tools/code", label: "أدوات البرمجة", icon: Code2, color: "bg-cyan-500" },
  { to: "/tools/design/image-generator", label: "توليد صورة", icon: Image, color: "bg-pink-500" },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-l from-primary via-indigo-500 to-accent p-6 md:p-8 text-white"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={24} />
            <span className="text-sm opacity-80">مرحباً بك في Masterly AI</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            أهلاً، {user?.name} 👋
          </h1>
          <p className="text-sm opacity-80 mb-4">
            استخدم أدوات الذكاء الاصطناعي لإنشاء محتوى احترافي
          </p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 text-sm font-medium backdrop-blur transition-colors"
              >
                <action.icon size={16} />
                {action.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
      </motion.div>

      {/* Header Ad */}
      <AdBanner position="header" page="dashboard" className="flex justify-center" />

      {/* XP Bar */}
      <XPBar />

      {/* Stats */}
      <StatsGrid />

      {/* In-content Ad */}
      <AdBanner position="in-content" page="dashboard" className="flex justify-center" />

      {/* Tools + Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <QuickTools />
        </div>
        <div className="space-y-4">
          <Achievements />
          <AdBanner position="sidebar" page="dashboard" className="flex justify-center" />
        </div>
      </div>

      {/* Between sections Ad */}
      <AdBanner position="between-sections" page="dashboard" className="flex justify-center" />

      {/* Activity */}
      <ActivityFeed limit={10} />

      {/* Footer Ad */}
      <AdBanner position="footer" page="dashboard" className="flex justify-center" />
    </div>
  );
}
