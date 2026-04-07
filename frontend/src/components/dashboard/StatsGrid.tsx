import { motion } from "framer-motion";
import { FileText, Type, Zap, Star } from "lucide-react";
import { getXP } from "../../lib/gamification";
import { getAllFavorites } from "../../lib/useFavorite";

interface Article {
  title: string;
  word_count?: number;
}

function getArticles(): Article[] {
  try { return JSON.parse(localStorage.getItem("masterly_articles") || "[]"); }
  catch { return []; }
}

export default function StatsGrid() {
  const articles = getArticles();
  const totalWords = articles.reduce((sum, a) => sum + (a.word_count || 0), 0);
  const xp = getXP();
  const favs = getAllFavorites();

  const stats = [
    { label: "المقالات", value: articles.length, icon: FileText, color: "from-blue-500 to-indigo-500" },
    { label: "الكلمات", value: totalWords.toLocaleString("ar-EG"), icon: Type, color: "from-purple-500 to-violet-500" },
    { label: "نقاط XP", value: xp, icon: Zap, color: "from-yellow-500 to-orange-500" },
    { label: "المفضلة", value: favs.length, icon: Star, color: "from-pink-500 to-rose-500" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-card rounded-xl border border-border p-4"
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center`}>
              <s.icon size={20} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
