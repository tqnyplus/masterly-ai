import { motion } from "framer-motion";
import { X, FileText, Calendar, Hash, BarChart3 } from "lucide-react";

interface Article {
  id: string;
  title: string;
  keyword?: string;
  category?: string;
  content: string;
  word_count?: number;
  seo_score?: number;
  status: string;
  created_date?: string;
}

interface ArticlePreviewProps {
  article: Article;
  onClose: () => void;
}

export default function ArticlePreview({ article, onClose }: ArticlePreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-card rounded-xl border border-border w-full max-w-3xl max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-bold text-lg flex items-center gap-2">
            <FileText size={20} className="text-primary" />
            معاينة المقال
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(80vh-130px)]">
          <h1 className="text-2xl font-bold mb-4">{article.title}</h1>
          <div className="flex flex-wrap gap-3 mb-6 text-sm text-muted-foreground">
            {article.keyword && (
              <span className="flex items-center gap-1">
                <Hash size={14} />
                {article.keyword}
              </span>
            )}
            {article.word_count && (
              <span className="flex items-center gap-1">
                <FileText size={14} />
                {article.word_count} كلمة
              </span>
            )}
            {article.seo_score !== undefined && (
              <span className="flex items-center gap-1">
                <BarChart3 size={14} />
                SEO: {article.seo_score}%
              </span>
            )}
            {article.created_date && (
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {new Date(article.created_date).toLocaleDateString("ar-EG")}
              </span>
            )}
          </div>
          <div
            className="prose prose-sm dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
