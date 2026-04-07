import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { getToolCategory } from "../lib/toolsData";
import AdBanner from "../components/ads/AdBanner";

export default function CategoryTools() {
  const { categoryId } = useParams();
  const category = categoryId ? getToolCategory(categoryId) : null;

  if (!category) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg">الفئة غير موجودة</p>
        <Link to="/" className="text-primary text-sm mt-2 inline-block">العودة للرئيسية</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
          <category.icon size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{category.name}</h1>
          <p className="text-sm text-muted-foreground">{category.description} • {category.tools.length} أداة</p>
        </div>
      </div>

      {/* Header Ad */}
      <AdBanner position="header" page="category" className="flex justify-center" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {category.tools.map((tool, i) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={
                tool.id === "article-generator"
                  ? "/tools/ai-articles/article-generator"
                  : `/tools/${category.id}/${tool.id}`
              }
              className="block bg-card rounded-xl border border-border p-4 hover:border-primary/30 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <tool.icon size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm">{tool.name}</h3>
                  <p className="text-xs text-muted-foreground">{tool.description}</p>
                </div>
                <ArrowLeft size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="flex gap-1.5 mt-2">
                {tool.isCode && (
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 text-[10px] font-medium">كود</span>
                )}
                {tool.useInternet && (
                  <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 text-[10px] font-medium">إنترنت</span>
                )}
                {tool.isImageTool && (
                  <span className="px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 text-[10px] font-medium">صور</span>
                )}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Between sections Ad */}
      <AdBanner position="between-sections" page="category" className="flex justify-center" />
    </div>
  );
}
