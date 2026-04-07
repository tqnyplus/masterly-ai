import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, FileText, Trash2, Eye, Hash, BarChart3, Calendar } from "lucide-react";
import ArticlePreview from "../components/articles/ArticlePreview";
import AdBanner from "../components/ads/AdBanner";

interface Article {
  id: string;
  title: string;
  keyword?: string;
  category?: string;
  content: string;
  word_count?: number;
  seo_score?: number;
  status: string;
  meta_description?: string;
  created_date?: string;
}

function getArticles(): Article[] {
  try { return JSON.parse(localStorage.getItem("masterly_articles") || "[]"); }
  catch { return []; }
}

function deleteArticle(id: string) {
  const articles = getArticles().filter((a) => a.id !== id);
  localStorage.setItem("masterly_articles", JSON.stringify(articles));
}

const statusLabels: Record<string, { label: string; color: string }> = {
  draft: { label: "مسودة", color: "bg-yellow-500/10 text-yellow-600" },
  published: { label: "منشور", color: "bg-green-500/10 text-green-600" },
  scheduled: { label: "مجدول", color: "bg-blue-500/10 text-blue-600" },
};

export default function Articles() {
  const [articles, setArticles] = useState(getArticles);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [preview, setPreview] = useState<Article | null>(null);

  const filtered = articles.filter((a) => {
    if (filterStatus !== "all" && a.status !== filterStatus) return false;
    if (filterCategory !== "all" && a.category !== filterCategory) return false;
    if (search && !a.title.includes(search)) return false;
    return true;
  });

  const categories = [...new Set(articles.map((a) => a.category).filter(Boolean))];

  const handleDelete = (id: string) => {
    deleteArticle(id);
    setArticles(getArticles());
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">المقالات</h1>
        <Link
          to="/tools/ai-articles/article-generator"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} />
          أنشئ مقال جديد
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="بحث بالعنوان..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none"
        >
          <option value="all">كل الحالات</option>
          <option value="draft">مسودة</option>
          <option value="published">منشور</option>
          <option value="scheduled">مجدول</option>
        </select>
        {categories.length > 0 && (
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none"
          >
            <option value="all">كل التصنيفات</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
      </div>

      {/* Article list Ad */}
      <AdBanner position="article-list" page="articles" className="flex justify-center" />

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <FileText size={48} className="mx-auto mb-3 opacity-50" />
          <p className="text-lg font-medium mb-1">لا توجد مقالات</p>
          <p className="text-sm">ابدأ بإنشاء مقالك الأول</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl border border-border p-4 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-sm line-clamp-2">{article.title}</h3>
                <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${
                  statusLabels[article.status]?.color || "bg-gray-100 text-gray-600"
                }`}>
                  {statusLabels[article.status]?.label || article.status}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-3">
                {article.keyword && (
                  <span className="flex items-center gap-1"><Hash size={10} />{article.keyword}</span>
                )}
                {article.word_count && (
                  <span className="flex items-center gap-1"><FileText size={10} />{article.word_count} كلمة</span>
                )}
                {article.seo_score !== undefined && (
                  <span className="flex items-center gap-1"><BarChart3 size={10} />SEO: {article.seo_score}%</span>
                )}
                {article.created_date && (
                  <span className="flex items-center gap-1">
                    <Calendar size={10} />
                    {new Date(article.created_date).toLocaleDateString("ar-EG")}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setPreview(article)}
                  className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted-foreground/10 text-sm transition-colors"
                >
                  <Eye size={14} />
                  معاينة
                </button>
                <button
                  onClick={() => handleDelete(article.id)}
                  className="px-3 py-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Footer Ad */}
      <AdBanner position="footer" page="articles" className="flex justify-center" />

      {/* Preview Modal */}
      <AnimatePresence>
        {preview && <ArticlePreview article={preview} onClose={() => setPreview(null)} />}
      </AnimatePresence>
    </div>
  );
}
