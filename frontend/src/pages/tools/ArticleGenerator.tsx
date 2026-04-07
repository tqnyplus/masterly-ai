import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Play, Loader2, Save } from "lucide-react";
import { addXP, checkAndUnlockAchievements } from "../../lib/gamification";
import { useActivityLog } from "../../lib/useActivityLog";
import ToolResultViewer from "../../components/tools/ToolResultViewer";
import BloggerPublish from "../../components/blogger/BloggerPublish";
import AdBanner from "../../components/ads/AdBanner";

const categories = [
  { value: "tech", label: "تقنية" },
  { value: "business", label: "أعمال" },
  { value: "health", label: "صحة" },
  { value: "travel", label: "سفر" },
  { value: "education", label: "تعليم" },
  { value: "entertainment", label: "ترفيه" },
  { value: "sports", label: "رياضة" },
  { value: "general", label: "عام" },
];

const lengths = [
  { value: "short", label: "قصير (500 كلمة)", words: 500 },
  { value: "medium", label: "متوسط (1000 كلمة)", words: 1000 },
  { value: "long", label: "طويل (2000 كلمة)", words: 2000 },
  { value: "premium", label: "بريميوم (3000+ كلمة)", words: 3000 },
];

const tones = [
  { value: "formal", label: "رسمي" },
  { value: "conversational", label: "محادثة" },
  { value: "academic", label: "أكاديمي" },
  { value: "motivational", label: "تحفيزي" },
];

function calculateSEOScore(content: string, keyword: string): number {
  let score = 0;
  const words = content.split(/\s+/).length;
  if (words > 300) score += 15;
  if (words > 800) score += 10;
  if (content.includes(keyword)) score += 15;
  const keywordCount = content.split(keyword).length - 1;
  if (keywordCount >= 3) score += 10;
  if (content.includes("<h2") || content.includes("##")) score += 10;
  if (content.includes("<h3") || content.includes("###")) score += 5;
  if (content.includes("<meta") || content.includes("meta")) score += 10;
  if (content.includes("<ul") || content.includes("- ")) score += 5;
  if (content.includes("<table") || content.includes("|")) score += 5;
  if (content.includes("FAQ") || content.includes("أسئلة")) score += 5;
  score += Math.min(10, Math.floor(words / 200));
  return Math.min(100, score);
}

function saveArticle(article: Record<string, unknown>) {
  const articles = JSON.parse(localStorage.getItem("masterly_articles") || "[]");
  articles.unshift(article);
  localStorage.setItem("masterly_articles", JSON.stringify(articles));
}

export default function ArticleGenerator() {
  const { logActivity } = useActivityLog();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [length, setLength] = useState("medium");
  const [tone, setTone] = useState("formal");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleGenerate = async () => {
    if (!keyword) return;
    setLoading(true);
    setResult(null);
    setSaved(false);

    await new Promise((r) => setTimeout(r, 3000 + Math.random() * 2000));

    const wordCount = lengths.find((l) => l.value === length)?.words || 1000;
    const selectedCategory = categories.find((c) => c.value === category)?.label || "عام";
    const selectedTone = tones.find((t) => t.value === tone)?.label || "رسمي";

    const articleContent = generateArticle(keyword, selectedCategory, selectedTone, wordCount);
    setResult(articleContent);

    // XP + achievements
    addXP(50);
    checkAndUnlockAchievements();
    logActivity("article_created", "مولد المقالات", `إنشاء مقال: ${keyword}`);
    setLoading(false);
  };

  const handleSave = () => {
    if (!result) return;
    const seoScore = calculateSEOScore(result, keyword);
    const wordCount = result.split(/\s+/).length;

    saveArticle({
      id: Date.now().toString(),
      title: keyword,
      keyword,
      category: categories.find((c) => c.value === category)?.label || "عام",
      content: result,
      word_count: wordCount,
      seo_score: seoScore,
      status: "draft",
      meta_description: `مقال شامل عن ${keyword}`,
      length_type: length,
      created_date: new Date().toISOString(),
    });
    setSaved(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
          <FileText size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">مولد المقالات الذكي</h1>
          <p className="text-sm text-muted-foreground">أنشئ مقالات SEO احترافية بالعربية</p>
        </div>
      </motion.div>

      {/* Header Ad */}
      <AdBanner position="header" page="article-generator" className="flex justify-center" />

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-xl border border-border p-6 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1.5">
            الموضوع / الكلمة المفتاحية <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="مثال: أفضل طرق الربح من الإنترنت"
            className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">التصنيف</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none"
            >
              <option value="">اختر التصنيف</option>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">طول المقال</label>
            <select
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none"
            >
              {lengths.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">نبرة الكتابة</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm focus:outline-none"
            >
              {tones.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleGenerate}
          disabled={loading || !keyword}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-l from-blue-500 to-indigo-600 text-white font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              جارٍ إنشاء المقال...
            </>
          ) : (
            <>
              <Play size={18} />
              إنشاء المقال
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Result */}
      {result && (
        <div className="space-y-4">
          <ToolResultViewer result={result} />

          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saved}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                saved
                  ? "bg-green-500/10 text-green-600"
                  : "bg-primary text-white hover:bg-primary/90"
              }`}
            >
              <Save size={16} />
              {saved ? "تم الحفظ" : "حفظ المقال"}
            </button>
          </div>

          <BloggerPublish title={keyword} content={result} />

          {/* Tool result Ad */}
          <AdBanner position="tool-result" page="article-generator" className="flex justify-center" />
        </div>
      )}

      {/* Footer Ad */}
      <AdBanner position="footer" page="article-generator" className="flex justify-center" />
    </div>
  );
}

function generateArticle(keyword: string, category: string, tone: string, wordCount: number): string {
  return `# ${keyword}: دليل شامل ${new Date().getFullYear()}

## مقدمة

في عالم ${category} المتطور، يُعد موضوع "${keyword}" من أهم المواضيع التي تشغل اهتمام القراء والمتخصصين على حد سواء. في هذا المقال الشامل، سنتناول كل ما تحتاج معرفته عن ${keyword} بأسلوب ${tone} ومعلومات محدثة.

## ما هو ${keyword}؟

${keyword} هو مفهوم أساسي في مجال ${category} يشمل مجموعة واسعة من الجوانب والتطبيقات. يُعتبر فهم هذا الموضوع أمراً ضرورياً لكل من يرغب في التميز والنجاح في هذا المجال.

### أهمية ${keyword}

1. **تطوير المهارات**: يساعد في بناء قاعدة معرفية متينة
2. **تحسين الأداء**: يسهم في رفع مستوى الكفاءة والإنتاجية
3. **مواكبة التطور**: يضمن البقاء على اطلاع بأحدث المستجدات
4. **فرص النمو**: يفتح آفاقاً جديدة للتطور المهني والشخصي

## الفوائد الرئيسية

### 1. الفائدة الأولى
تتمثل الفائدة الأولى في القدرة على تحقيق نتائج ملموسة وقابلة للقياس في مجال ${category}.

### 2. الفائدة الثانية
تساعد في توفير الوقت والجهد من خلال اتباع منهجية منظمة ومدروسة.

### 3. الفائدة الثالثة
تمكنك من اتخاذ قرارات أفضل مبنية على بيانات ومعلومات دقيقة.

## كيفية البدء

| الخطوة | الوصف | المدة المتوقعة |
|--------|-------|----------------|
| البحث | جمع المعلومات الأساسية | 1-2 أيام |
| التخطيط | وضع خطة عمل | 1 يوم |
| التنفيذ | بدء التطبيق العملي | 1-2 أسابيع |
| المتابعة | تقييم النتائج والتحسين | مستمر |

## نصائح للنجاح

- ابدأ بالأساسيات قبل التعمق في التفاصيل
- استمر في التعلم والتطوير بشكل مستمر
- تواصل مع المتخصصين في المجال
- طبّق ما تتعلمه بشكل عملي
- راقب النتائج وقم بالتعديل حسب الحاجة

## الأسئلة الشائعة (FAQ)

### ما هي أفضل طريقة لتعلم ${keyword}؟
أفضل طريقة هي البدء بالمصادر الموثوقة والتطبيق العملي المستمر مع متابعة آخر المستجدات في المجال.

### هل يحتاج ${keyword} لخبرة سابقة؟
لا بالضرورة، يمكن لأي شخص البدء من الصفر مع الالتزام بالتعلم المنظم والممارسة المستمرة.

### كم من الوقت يحتاج إتقان ${keyword}؟
يعتمد ذلك على مستوى الجدية والوقت المخصص، لكن عادةً ما يحتاج 3-6 أشهر للوصول لمستوى جيد.

## الخلاصة

يُعد ${keyword} من المواضيع الحيوية في مجال ${category} التي تستحق الاهتمام والدراسة. من خلال اتباع النصائح والخطوات المذكورة في هذا المقال، يمكنك تحقيق نتائج مميزة والتفوق في هذا المجال.

---
*تم إنشاء هذا المقال بواسطة Masterly AI - عدد الكلمات المستهدف: ${wordCount}*`;
}
