import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ArrowLeft, Trash2 } from "lucide-react";
import { getAllFavorites, removeFavorite } from "../lib/useFavorite";
import { getToolCategory } from "../lib/toolsData";
import AdBanner from "../components/ads/AdBanner";

export default function Favorites() {
  const [favs, setFavs] = useState(getAllFavorites);

  const handleRemove = (toolId: string) => {
    removeFavorite(toolId);
    setFavs(getAllFavorites());
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <Star size={24} className="text-yellow-500" />
        الأدوات المفضلة
      </h1>

      {favs.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Star size={48} className="mx-auto mb-3 opacity-50" />
          <p className="text-lg font-medium mb-1">لا توجد أدوات مفضلة</p>
          <p className="text-sm mb-4">أضف أدواتك المفضلة للوصول السريع</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium"
          >
            استعرض الأدوات
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favs.map((fav, i) => {
            const category = getToolCategory(fav.tool_category);
            const tool = category?.tools.find((t) => t.id === fav.tool_id);
            const Icon = tool?.icon || Star;
            return (
              <motion.div
                key={fav.tool_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl border border-border p-4 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category?.color || "from-gray-400 to-gray-500"} flex items-center justify-center`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{fav.tool_name}</p>
                    <p className="text-xs text-muted-foreground">{category?.name || fav.tool_category}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/tools/${fav.tool_category}/${fav.tool_id}`}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <ArrowLeft size={14} />
                    استخدم الأداة
                  </Link>
                  <button
                    onClick={() => handleRemove(fav.tool_id)}
                    className="px-3 py-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
      {/* Footer Ad */}
      <AdBanner position="footer" page="favorites" className="flex justify-center" />
    </div>
  );
}
