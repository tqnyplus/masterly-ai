import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Star, Loader2, ArrowRight } from "lucide-react";
import { getToolCategory, getTool } from "../../lib/toolsData";
import { useFavorite } from "../../lib/useFavorite";
import { useActivityLog } from "../../lib/useActivityLog";
import { addXP, checkAndUnlockAchievements } from "../../lib/gamification";
import ToolResultViewer from "../../components/tools/ToolResultViewer";
import ToolSidebar from "../../components/tools/ToolSidebar";
import AdBanner from "../../components/ads/AdBanner";

export default function GenericAITool() {
  const { categoryId, toolId } = useParams();
  const category = categoryId ? getToolCategory(categoryId) : null;
  const tool = categoryId && toolId ? getTool(categoryId, toolId) : null;
  const { isFav, toggle: toggleFav } = useFavorite(
    tool?.id || "",
    tool?.name || "",
    categoryId || ""
  );
  const { logActivity } = useActivityLog();

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  if (!category || !tool) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg">الأداة غير موجودة</p>
        <Link to="/" className="text-primary text-sm mt-2 inline-block">العودة للرئيسية</Link>
      </div>
    );
  }

  const handleRun = async () => {
    const missing = tool.fields.filter((f) => f.required && !inputs[f.name]);
    if (missing.length > 0) return;

    setLoading(true);
    setResult(null);

    try {
      // Simulate AI processing
      tool.promptFn(inputs);
      await new Promise((r) => setTimeout(r, 2000 + Math.random() * 2000));

      // Generate mock result based on inputs
      const mockResult = generateMockResult(tool.name, inputs);
      setResult(mockResult);

      // Gamification
      addXP(tool.isImageTool ? 15 : 10);
      checkAndUnlockAchievements();
      logActivity("tool_used", tool.name, `استخدام أداة: ${tool.name}`);
    } catch {
      setResult("حدث خطأ أثناء التشغيل. يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-0 -m-4 md:-m-6 min-h-[calc(100vh-80px)]">
      <ToolSidebar />
      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to={`/tools/${categoryId}`} className="p-2 rounded-lg hover:bg-muted">
                <ArrowRight size={18} />
              </Link>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                <tool.icon size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{tool.name}</h1>
                <p className="text-sm text-muted-foreground">{tool.description}</p>
              </div>
            </div>
            <button
              onClick={toggleFav}
              className={`p-2 rounded-lg transition-colors ${
                isFav ? "text-yellow-500 bg-yellow-500/10" : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <Star size={20} fill={isFav ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Input Fields */}
          <div className="bg-card rounded-xl border border-border p-6 space-y-4">
            {tool.fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium mb-1.5">
                  {field.label}
                  {field.required && <span className="text-red-500 mr-1">*</span>}
                </label>
                {field.type === "select" ? (
                  <select
                    value={inputs[field.name] || ""}
                    onChange={(e) => setInputs({ ...inputs, [field.name]: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="">{field.placeholder || "اختر..."}</option>
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    value={inputs[field.name] || ""}
                    onChange={(e) => setInputs({ ...inputs, [field.name]: e.target.value })}
                    placeholder={field.placeholder}
                    rows={4}
                    className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                ) : (
                  <input
                    type="text"
                    value={inputs[field.name] || ""}
                    onChange={(e) => setInputs({ ...inputs, [field.name]: e.target.value })}
                    placeholder={field.placeholder}
                    className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                )}
              </div>
            ))}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleRun}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-l from-primary to-accent text-white font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  جارٍ التشغيل...
                </>
              ) : (
                <>
                  <Play size={18} />
                  تشغيل الأداة
                </>
              )}
            </motion.button>
          </div>

          {/* Result */}
          {result && (
            <>
              <ToolResultViewer result={result} isCode={tool.isCode} />
              {/* Tool result Ad */}
              <AdBanner position="tool-result" page="tool" className="flex justify-center mt-4" />
            </>
          )}

          {/* In-content Ad */}
          <AdBanner position="in-content" page="tool" className="flex justify-center" />
        </div>
      </div>
    </div>
  );
}

function generateMockResult(toolName: string, inputs: Record<string, string>): string {
  const mainInput = Object.values(inputs)[0] || "النتيجة";
  return `# نتيجة ${toolName}

## المدخلات
${Object.entries(inputs).map(([k, v]) => `- **${k}**: ${v}`).join("\n")}

## النتيجة

هذه نتيجة تجريبية من أداة **${toolName}**.

### التفاصيل
في بيئة الإنتاج، ستتصل هذه الأداة بنموذج الذكاء الاصطناعي لتوليد نتائج حقيقية بناءً على المدخلات "${mainInput}".

### الخطوات التالية
1. راجع النتيجة بعناية
2. قم بتعديلها حسب احتياجاتك
3. انسخ النتيجة أو حمّلها

---
*تم التوليد بواسطة Masterly AI*`;
}
