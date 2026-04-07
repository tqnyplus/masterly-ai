import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, ExternalLink, CheckCircle, AlertCircle } from "lucide-react";

interface BloggerPublishProps {
  title: string;
  content: string;
}

export default function BloggerPublish({ title }: BloggerPublishProps) {
  const [blogUrl, setBlogUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "publishing" | "success" | "error">("idle");

  const publish = async () => {
    if (!blogUrl) return;
    setStatus("publishing");
    // Mock Blogger API - in production this would use the real Blogger API
    await new Promise((r) => setTimeout(r, 2000));
    setStatus("success");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl border border-border p-4"
    >
      <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
        <Globe size={16} className="text-orange-500" />
        نشر على Blogger
      </h3>

      {status === "success" ? (
        <div className="flex items-center gap-2 text-green-600 text-sm">
          <CheckCircle size={16} />
          <span>تم النشر بنجاح!</span>
        </div>
      ) : status === "error" ? (
        <div className="flex items-center gap-2 text-red-500 text-sm">
          <AlertCircle size={16} />
          <span>حدث خطأ في النشر</span>
        </div>
      ) : (
        <div className="space-y-3">
          <input
            type="url"
            placeholder="رابط مدونتك على Blogger"
            value={blogUrl}
            onChange={(e) => setBlogUrl(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            dir="ltr"
          />
          <p className="text-xs text-muted-foreground">
            العنوان: {title}
          </p>
          <button
            onClick={publish}
            disabled={!blogUrl || status === "publishing"}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 disabled:opacity-50 transition-colors"
          >
            {status === "publishing" ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                جارٍ النشر...
              </>
            ) : (
              <>
                <ExternalLink size={14} />
                نشر الآن
              </>
            )}
          </button>
        </div>
      )}
    </motion.div>
  );
}
