import {
  FileText, Search, PenTool, BarChart3, Share2, Code2, Settings, DollarSign,
  Shield, Wrench, Palette, Globe, Key, Hash, Lightbulb, ListOrdered,
  RefreshCw, MessageSquare, FileSearch, Link, Eye, Calendar, Zap, Type,
  Layout, Database, Terminal, Minimize2, FileJson, Lock, CheckCircle,
  Calculator, Target, HelpCircle, BookOpen, Image, QrCode, Wand2,
  Bug, Heading, Map, FileCode, Navigation, AlertTriangle, ArrowRight
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ToolField {
  name: string;
  label: string;
  type: "input" | "textarea" | "select";
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  isCode?: boolean;
  useInternet?: boolean;
  isImageTool?: boolean;
  fields: ToolField[];
  promptFn: (inputs: Record<string, string>) => string;
}

export interface ToolCategory {
  id: string;
  name: string;
  nameEn: string;
  icon: LucideIcon;
  color: string;
  description: string;
  tools: Tool[];
}

const topicField: ToolField = { name: "topic", label: "الموضوع", type: "input", placeholder: "أدخل الموضوع...", required: true };
const kwField: ToolField = { name: "keyword", label: "الكلمة المفتاحية", type: "input", placeholder: "أدخل الكلمة...", required: true };
const contentField: ToolField = { name: "content", label: "المحتوى", type: "textarea", placeholder: "الصق المحتوى هنا...", required: true };
const toneField: ToolField = { name: "tone", label: "النبرة", type: "select", options: [
  { value: "formal", label: "رسمي" }, { value: "conversational", label: "محادثة" },
  { value: "academic", label: "أكاديمي" }, { value: "motivational", label: "تحفيزي" }
]};

export const toolCategories: ToolCategory[] = [
  {
    id: "ai-articles", name: "مولد المقالات", nameEn: "Article Generator", icon: FileText,
    color: "from-blue-500 to-indigo-600", description: "إنشاء مقالات احترافية بالذكاء الاصطناعي",
    tools: [{
      id: "article-generator", name: "مولد المقالات الذكي", description: "إنشاء مقالات SEO متكاملة", icon: FileText,
      fields: [
        { ...topicField, label: "الموضوع / الكلمة المفتاحية" },
        { name: "category", label: "التصنيف", type: "select", options: [
          { value: "tech", label: "تقنية" }, { value: "business", label: "أعمال" },
          { value: "health", label: "صحة" }, { value: "travel", label: "سفر" },
          { value: "education", label: "تعليم" }, { value: "general", label: "عام" }
        ]},
        { name: "length", label: "طول المقال", type: "select", options: [
          { value: "short", label: "قصير (500)" }, { value: "medium", label: "متوسط (1000)" },
          { value: "long", label: "طويل (2000)" }, { value: "premium", label: "بريميوم (3000+)" }
        ]},
        toneField
      ],
      promptFn: (inputs) => `اكتب مقال عن "${inputs.topic}" بنبرة ${inputs.tone || "رسمي"}. الطول: ${inputs.length || "medium"}.`,
    }],
  },
  {
    id: "keywords", name: "أدوات الكلمات المفتاحية", nameEn: "Keyword Tools", icon: Search,
    color: "from-green-500 to-emerald-600", description: "تحليل واكتشاف الكلمات المفتاحية",
    tools: [
      { id: "keyword-analyzer", name: "محلل الكلمات المفتاحية", description: "تحليل شامل للكلمة", icon: Search, useInternet: true, fields: [kwField], promptFn: (i) => `حلل الكلمة المفتاحية "${i.keyword}" وقدم تحليل شامل` },
      { id: "longtail-generator", name: "مولد Long-tail", description: "كلمات مفتاحية طويلة", icon: ArrowRight, fields: [kwField], promptFn: (i) => `ولّد 20 كلمة مفتاحية طويلة لـ "${i.keyword}"` },
      { id: "lsi-generator", name: "مولد LSI", description: "كلمات LSI المرتبطة", icon: Link, fields: [kwField], promptFn: (i) => `ولّد كلمات LSI لـ "${i.keyword}"` },
      { id: "people-ask", name: "أسئلة الناس", description: "أسئلة يطرحها الناس", icon: HelpCircle, useInternet: true, fields: [kwField], promptFn: (i) => `أسئلة الناس حول "${i.keyword}"` },
      { id: "search-intent", name: "نية البحث", description: "تحليل نية البحث", icon: Target, fields: [kwField], promptFn: (i) => `حلل نية البحث لـ "${i.keyword}"` },
      { id: "keyword-cluster", name: "تجميع الكلمات", description: "تجميع في مجموعات", icon: Hash, fields: [kwField], promptFn: (i) => `جمّع الكلمات المفتاحية لـ "${i.keyword}"` },
      { id: "keyword-difficulty", name: "صعوبة الكلمة", description: "تقييم صعوبة التصدر", icon: BarChart3, fields: [kwField], promptFn: (i) => `قيّم صعوبة "${i.keyword}"` },
      { id: "keyword-local", name: "كلمات محلية", description: "كلمات مفتاحية محلية", icon: Map, fields: [kwField, { name: "location", label: "الموقع", type: "input", placeholder: "السعودية" }], promptFn: (i) => `كلمات محلية لـ "${i.keyword}" في ${i.location || "الوطن العربي"}` },
    ],
  },
  {
    id: "content", name: "أدوات المحتوى", nameEn: "Content Tools", icon: PenTool,
    color: "from-purple-500 to-violet-600", description: "إنشاء وتحسين المحتوى",
    tools: [
      { id: "title-generator", name: "مولد العناوين", description: "عناوين جذابة", icon: Type, fields: [topicField], promptFn: (i) => `ولّد 15 عنواناً عن "${i.topic}"` },
      { id: "intro-generator", name: "مولد المقدمات", description: "مقدمات احترافية", icon: BookOpen, fields: [topicField, toneField], promptFn: (i) => `اكتب 3 مقدمات عن "${i.topic}"` },
      { id: "conclusion-generator", name: "مولد الخاتمة", description: "خواتم مؤثرة", icon: CheckCircle, fields: [topicField], promptFn: (i) => `اكتب خاتمة عن "${i.topic}"` },
      { id: "rewriter", name: "إعادة الصياغة", description: "أعد صياغة النص", icon: RefreshCw, fields: [contentField, toneField], promptFn: (i) => `أعد صياغة: "${i.content}"` },
      { id: "ideas-generator", name: "مولد الأفكار", description: "أفكار إبداعية", icon: Lightbulb, fields: [topicField], promptFn: (i) => `ولّد 20 فكرة عن "${i.topic}"` },
      { id: "outline-generator", name: "مولد المخططات", description: "مخطط مقال منظم", icon: ListOrdered, fields: [topicField], promptFn: (i) => `أنشئ مخططاً عن "${i.topic}"` },
      { id: "ad-copy-generator", name: "كتابة إعلانات", description: "نصوص إعلانية", icon: Zap, fields: [{ name: "product", label: "المنتج", type: "input", placeholder: "اسم المنتج...", required: true }], promptFn: (i) => `اكتب 5 إعلانات لـ "${i.product}"` },
      { id: "product-desc", name: "وصف المنتجات", description: "أوصاف احترافية", icon: FileSearch, fields: [{ name: "product", label: "المنتج", type: "input", placeholder: "اسم المنتج...", required: true }], promptFn: (i) => `وصف احترافي لـ "${i.product}"` },
      { id: "video-script", name: "سكريبت فيديو", description: "سكريبتات فيديو", icon: FileText, fields: [topicField], promptFn: (i) => `اكتب سكريبت فيديو عن "${i.topic}"` },
      { id: "grammar-check", name: "تدقيق لغوي", description: "تصحيح الأخطاء", icon: CheckCircle, fields: [contentField], promptFn: (i) => `دقق النص: "${i.content}"` },
      { id: "faq-generator", name: "مولد FAQ", description: "أسئلة شائعة", icon: HelpCircle, fields: [topicField], promptFn: (i) => `ولّد 10 FAQ عن "${i.topic}"` },
      { id: "article-rewrite", name: "إعادة كتابة مقال", description: "أعد كتابة مقال", icon: RefreshCw, fields: [contentField], promptFn: (i) => `أعد كتابة المقال: "${i.content}"` },
      { id: "article-expand", name: "توسيع المقال", description: "أضف تفاصيل", icon: ArrowRight, fields: [contentField], promptFn: (i) => `وسّع المحتوى: "${i.content}"` },
      { id: "article-summary", name: "تلخيص المقال", description: "ملخص مختصر", icon: FileText, fields: [contentField], promptFn: (i) => `لخّص: "${i.content}"` },
    ],
  },
  {
    id: "seo", name: "أدوات SEO", nameEn: "SEO Tools", icon: BarChart3,
    color: "from-orange-500 to-red-500", description: "تحسين محركات البحث",
    tools: [
      { id: "seo-analyzer", name: "محلل SEO", description: "تحليل شامل", icon: BarChart3, useInternet: true, fields: [{ name: "url", label: "رابط الموقع", type: "input", placeholder: "https://...", required: true }], promptFn: (i) => `حلل SEO لـ "${i.url}"` },
      { id: "competitor-analyzer", name: "تحليل المنافسين", description: "تحليل مواقع المنافسين", icon: Eye, useInternet: true, fields: [{ name: "url", label: "رابط المنافس", type: "input", placeholder: "https://...", required: true }], promptFn: (i) => `حلل المنافس "${i.url}"` },
      { id: "meta-generator", name: "مولد الميتا", description: "عناوين ووصف ميتا", icon: FileCode, fields: [topicField, kwField], promptFn: (i) => `ولّد meta لـ "${i.topic}" بكلمة "${i.keyword}"` },
      { id: "keyword-density", name: "كثافة الكلمات", description: "تحليل الكثافة", icon: Hash, fields: [contentField, kwField], promptFn: (i) => `حلل كثافة "${i.keyword}" في النص` },
      { id: "heading-analyzer", name: "محلل العناوين", description: "تحليل هيكل العناوين", icon: Heading, fields: [contentField], promptFn: (i) => `حلل العناوين في: "${i.content}"` },
      { id: "link-analyzer", name: "محلل الروابط", description: "تحليل الروابط", icon: Link, fields: [{ name: "url", label: "رابط الصفحة", type: "input", placeholder: "https://...", required: true }], promptFn: (i) => `حلل روابط "${i.url}"` },
      { id: "readability-check", name: "قابلية القراءة", description: "تقييم سهولة القراءة", icon: Eye, fields: [contentField], promptFn: (i) => `قيّم قابلية قراءة: "${i.content}"` },
    ],
  },
  {
    id: "social", name: "أدوات السوشيال ميديا", nameEn: "Social Media", icon: Share2,
    color: "from-pink-500 to-rose-600", description: "محتوى لمنصات التواصل",
    tools: [
      { id: "hashtag-generator", name: "مولد الهاشتاقات", description: "هاشتاقات مناسبة", icon: Hash, fields: [topicField], promptFn: (i) => `ولّد 30 هاشتاق عن "${i.topic}"` },
      { id: "post-generator", name: "مولد المنشورات", description: "منشورات جذابة", icon: MessageSquare, fields: [topicField], promptFn: (i) => `اكتب 5 منشورات عن "${i.topic}"` },
      { id: "bio-generator", name: "مولد البايو", description: "بايو احترافي", icon: PenTool, fields: [{ name: "name", label: "الاسم", type: "input", placeholder: "اسمك...", required: true }], promptFn: (i) => `اكتب 5 بايو لـ "${i.name}"` },
      { id: "content-calendar", name: "تقويم المحتوى", description: "خطة محتوى شهرية", icon: Calendar, fields: [{ name: "niche", label: "المجال", type: "input", placeholder: "مجال المحتوى...", required: true }], promptFn: (i) => `تقويم محتوى شهري في "${i.niche}"` },
      { id: "viral-tweet", name: "تغريدة فيروسية", description: "تغريدات قابلة للانتشار", icon: Zap, fields: [topicField], promptFn: (i) => `اكتب 10 تغريدات عن "${i.topic}"` },
      { id: "best-times", name: "أفضل أوقات النشر", description: "أوقات النشر المثالية", icon: Calendar, useInternet: true, fields: [{ name: "platform", label: "المنصة", type: "select", options: [{ value: "instagram", label: "انستقرام" }, { value: "twitter", label: "تويتر" }, { value: "tiktok", label: "تيكتوك" }], required: true }], promptFn: (i) => `أفضل أوقات النشر على ${i.platform}` },
    ],
  },
  {
    id: "code", name: "أدوات البرمجة", nameEn: "Code Tools", icon: Code2,
    color: "from-cyan-500 to-blue-600", description: "أدوات مساعدة للمبرمجين",
    tools: [
      { id: "html-generator", name: "مولد HTML", description: "توليد كود HTML", icon: Code2, isCode: true, fields: [{ name: "desc", label: "وصف الصفحة", type: "textarea", placeholder: "صف الصفحة...", required: true }], promptFn: (i) => `أنشئ HTML لـ: "${i.desc}"` },
      { id: "react-generator", name: "مولد React", description: "مكونات React", icon: Code2, isCode: true, fields: [{ name: "desc", label: "وصف المكون", type: "textarea", placeholder: "صف المكون...", required: true }], promptFn: (i) => `أنشئ React component: "${i.desc}"` },
      { id: "tailwind-generator", name: "مولد Tailwind", description: "تصاميم Tailwind", icon: Palette, isCode: true, fields: [{ name: "desc", label: "وصف التصميم", type: "textarea", placeholder: "صف التصميم...", required: true }], promptFn: (i) => `أنشئ Tailwind لـ: "${i.desc}"` },
      { id: "regex-generator", name: "مولد Regex", description: "تعبيرات Regex", icon: Terminal, isCode: true, fields: [{ name: "desc", label: "وصف النمط", type: "input", placeholder: "بريد إلكتروني، رقم هاتف...", required: true }], promptFn: (i) => `أنشئ regex لـ: "${i.desc}"` },
      { id: "sql-generator", name: "مولد SQL", description: "استعلامات SQL", icon: Database, isCode: true, fields: [{ name: "desc", label: "وصف الاستعلام", type: "textarea", placeholder: "صف ما تريد...", required: true }], promptFn: (i) => `اكتب SQL لـ: "${i.desc}"` },
      { id: "code-formatter", name: "منسق الكود", description: "تنسيق الكود", icon: Settings, isCode: true, fields: [{ name: "code", label: "الكود", type: "textarea", placeholder: "الصق الكود...", required: true }], promptFn: (i) => `نسّق الكود: ${i.code}` },
      { id: "code-minifier", name: "ضغط الكود", description: "تصغير حجم الكود", icon: Minimize2, isCode: true, fields: [{ name: "code", label: "الكود", type: "textarea", placeholder: "الصق الكود...", required: true }], promptFn: (i) => `اضغط الكود: ${i.code}` },
      { id: "json-generator", name: "مولد JSON", description: "بيانات JSON", icon: FileJson, isCode: true, fields: [{ name: "desc", label: "وصف البيانات", type: "textarea", placeholder: "صف البيانات...", required: true }], promptFn: (i) => `ولّد JSON لـ: "${i.desc}"` },
    ],
  },
  {
    id: "technical-seo", name: "SEO التقني", nameEn: "Technical SEO", icon: Settings,
    color: "from-yellow-500 to-amber-600", description: "أدوات SEO التقنية",
    tools: [
      { id: "toc-generator", name: "مولد جدول المحتويات", description: "جدول محتويات HTML", icon: ListOrdered, isCode: true, fields: [contentField], promptFn: (i) => `أنشئ جدول محتويات من: "${i.content}"` },
      { id: "schema-generator", name: "مولد Schema", description: "Schema.org JSON-LD", icon: FileJson, isCode: true, fields: [{ name: "type", label: "النوع", type: "select", options: [{ value: "article", label: "مقال" }, { value: "product", label: "منتج" }, { value: "faq", label: "FAQ" }], required: true }, topicField], promptFn: (i) => `ولّد Schema ${i.type} عن "${i.topic}"` },
      { id: "breadcrumb-generator", name: "مولد Breadcrumb", description: "مسار التنقل", icon: Navigation, isCode: true, fields: [{ name: "path", label: "المسار", type: "input", placeholder: "الرئيسية > القسم > الصفحة", required: true }], promptFn: (i) => `ولّد Breadcrumb لـ: "${i.path}"` },
      { id: "og-generator", name: "مولد Open Graph", description: "وسوم Open Graph", icon: Share2, isCode: true, fields: [topicField], promptFn: (i) => `ولّد OG tags لـ "${i.topic}"` },
      { id: "sitemap-generator", name: "مولد Sitemap", description: "خريطة الموقع XML", icon: Map, isCode: true, fields: [{ name: "urls", label: "الروابط", type: "textarea", placeholder: "رابط واحد في كل سطر...", required: true }], promptFn: (i) => `ولّد sitemap.xml من: ${i.urls}` },
      { id: "robots-generator", name: "مولد robots.txt", description: "ملف robots.txt", icon: FileCode, isCode: true, fields: [{ name: "sitemap_url", label: "رابط Sitemap", type: "input", placeholder: "https://example.com/sitemap.xml" }], promptFn: (i) => `ولّد robots.txt مع sitemap: ${i.sitemap_url || ""}` },
    ],
  },
  {
    id: "monetization", name: "الربح من الإنترنت", nameEn: "Monetization", icon: DollarSign,
    color: "from-emerald-500 to-green-600", description: "أدوات الربح من الإنترنت",
    tools: [
      { id: "adsense-calculator", name: "حاسبة AdSense", description: "حساب أرباح AdSense", icon: Calculator, fields: [{ name: "visits", label: "الزيارات اليومية", type: "input", placeholder: "1000", required: true }], promptFn: (i) => `احسب أرباح AdSense لـ ${i.visits} زيارة/يوم` },
      { id: "ad-placement", name: "أماكن الإعلانات", description: "أفضل مواضع الإعلانات", icon: Layout, fields: [{ name: "siteType", label: "نوع الموقع", type: "select", options: [{ value: "blog", label: "مدونة" }, { value: "news", label: "أخبار" }, { value: "ecommerce", label: "متجر" }], required: true }], promptFn: (i) => `أفضل مواضع إعلانات لـ "${i.siteType}"` },
      { id: "adsense-checker", name: "فحص AdSense", description: "فحص جاهزية الموقع", icon: CheckCircle, useInternet: true, fields: [{ name: "url", label: "رابط الموقع", type: "input", placeholder: "https://...", required: true }], promptFn: (i) => `افحص جاهزية "${i.url}" لـ AdSense` },
      { id: "adsense-assistant", name: "مساعد AdSense", description: "حل مشاكل AdSense", icon: HelpCircle, fields: [{ name: "problem", label: "المشكلة", type: "textarea", placeholder: "صف مشكلتك...", required: true }], promptFn: (i) => `حل مشكلة AdSense: "${i.problem}"` },
      { id: "ad-banner-generator", name: "مولد بانرات", description: "بانرات إعلانية", icon: Image, isCode: true, fields: [{ name: "desc", label: "وصف البانر", type: "textarea", placeholder: "صف البانر...", required: true }], promptFn: (i) => `أنشئ بانر HTML/CSS: "${i.desc}"` },
      { id: "ad-script-generator", name: "مولد سكريبت إعلاني", description: "سكريبتات إعلانية", icon: Code2, isCode: true, fields: [{ name: "adType", label: "النوع", type: "select", options: [{ value: "adsense", label: "AdSense" }, { value: "custom", label: "مخصص" }], required: true }], promptFn: (i) => `أنشئ سكريبت إعلاني "${i.adType}"` },
      { id: "niche-analyzer", name: "محلل النيتش", description: "تحليل مجالات الربح", icon: Target, useInternet: true, fields: [{ name: "niche", label: "المجال", type: "input", placeholder: "التقنية، الصحة...", required: true }], promptFn: (i) => `حلل مجال "${i.niche}" للربح` },
      { id: "affiliate-calc", name: "حاسبة الأفلييت", description: "حساب عمولات الأفلييت", icon: Calculator, fields: [{ name: "product_price", label: "سعر المنتج $", type: "input", placeholder: "100", required: true }], promptFn: (i) => `احسب أرباح أفلييت: $${i.product_price}` },
    ],
  },
  {
    id: "legal", name: "الأدوات القانونية", nameEn: "Legal Tools", icon: Shield,
    color: "from-slate-500 to-gray-600", description: "صفحات قانونية للمواقع",
    tools: [
      { id: "privacy-policy", name: "سياسة الخصوصية", description: "صفحة سياسة خصوصية", icon: Shield, fields: [{ name: "siteName", label: "اسم الموقع", type: "input", placeholder: "اسم موقعك...", required: true }], promptFn: (i) => `اكتب سياسة خصوصية لـ "${i.siteName}"` },
      { id: "terms-generator", name: "شروط الاستخدام", description: "شروط وأحكام", icon: FileText, fields: [{ name: "siteName", label: "اسم الموقع", type: "input", placeholder: "اسم موقعك...", required: true }], promptFn: (i) => `اكتب شروط استخدام لـ "${i.siteName}"` },
      { id: "disclaimer-generator", name: "إخلاء المسؤولية", description: "صفحة إخلاء مسؤولية", icon: AlertTriangle, fields: [{ name: "siteName", label: "اسم الموقع", type: "input", placeholder: "اسم موقعك...", required: true }], promptFn: (i) => `اكتب إخلاء مسؤولية لـ "${i.siteName}"` },
    ],
  },
  {
    id: "tools", name: "أدوات عامة", nameEn: "General Tools", icon: Wrench,
    color: "from-gray-500 to-zinc-600", description: "أدوات مفيدة متنوعة",
    tools: [
      { id: "password-generator", name: "مولد كلمات المرور", description: "كلمات مرور آمنة", icon: Key, fields: [{ name: "length", label: "الطول", type: "select", options: [{ value: "8", label: "8 أحرف" }, { value: "16", label: "16 حرف" }, { value: "24", label: "24 حرف" }] }], promptFn: (i) => `ولّد 5 كلمات مرور آمنة بطول ${i.length || "12"}` },
      { id: "password-checker", name: "فاحص كلمة المرور", description: "فحص قوة كلمة المرور", icon: Lock, fields: [{ name: "password", label: "كلمة المرور", type: "input", placeholder: "أدخل كلمة المرور...", required: true }], promptFn: (i) => `حلل قوة كلمة المرور: "${i.password}"` },
    ],
  },
  {
    id: "design", name: "أدوات التصميم", nameEn: "Design Tools", icon: Palette,
    color: "from-fuchsia-500 to-pink-600", description: "أدوات تصميم وإبداع",
    tools: [
      { id: "color-palette", name: "لوحة الألوان", description: "لوحات ألوان متناسقة", icon: Palette, fields: [{ name: "mood", label: "المزاج", type: "select", options: [{ value: "professional", label: "احترافي" }, { value: "playful", label: "مرح" }, { value: "elegant", label: "أنيق" }], required: true }], promptFn: (i) => `ولّد لوحة ألوان ${i.mood}` },
      { id: "gradient-generator", name: "مولد التدرجات", description: "تدرجات لونية", icon: Palette, isCode: true, fields: [{ name: "style", label: "الأسلوب", type: "select", options: [{ value: "modern", label: "عصري" }, { value: "sunset", label: "غروب" }, { value: "ocean", label: "محيط" }] }], promptFn: (i) => `ولّد 10 تدرجات ${i.style || "عصري"}` },
      { id: "button-generator", name: "مولد الأزرار", description: "أزرار CSS جاهزة", icon: Layout, isCode: true, fields: [{ name: "style", label: "الأسلوب", type: "select", options: [{ value: "modern", label: "عصري" }, { value: "gradient", label: "متدرج" }, { value: "outline", label: "محيط" }], required: true }], promptFn: (i) => `أنشئ 5 أزرار CSS ${i.style}` },
      { id: "domain-generator", name: "مولد أسماء النطاقات", description: "اقتراحات نطاقات", icon: Globe, fields: [{ name: "keywords", label: "كلمات مفتاحية", type: "input", placeholder: "كلمات...", required: true }], promptFn: (i) => `اقترح 20 نطاق لـ "${i.keywords}"` },
      { id: "image-generator", name: "مولد الصور", description: "توليد صور بالذكاء الاصطناعي", icon: Image, isImageTool: true, fields: [{ name: "prompt", label: "وصف الصورة", type: "textarea", placeholder: "صف الصورة...", required: true }], promptFn: (i) => `Generate image: ${i.prompt}` },
      { id: "thumbnail-generator", name: "مولد الصور المصغرة", description: "صور مصغرة لليوتيوب", icon: Image, isCode: true, fields: [{ name: "title", label: "العنوان", type: "input", placeholder: "عنوان الفيديو...", required: true }], promptFn: (i) => `صورة مصغرة HTML لـ "${i.title}"` },
      { id: "qr-generator", name: "مولد QR Code", description: "رموز QR", icon: QrCode, isCode: true, fields: [{ name: "data", label: "الرابط", type: "input", placeholder: "https://...", required: true }], promptFn: (i) => `أنشئ QR code لـ: "${i.data}"` },
      { id: "alt-text-generator", name: "مولد النص البديل", description: "نص بديل للصور", icon: FileText, fields: [{ name: "imageDesc", label: "وصف الصورة", type: "textarea", placeholder: "صف الصورة...", required: true }], promptFn: (i) => `ولّد 5 نصوص بديلة لـ: "${i.imageDesc}"` },
    ],
  },
  {
    id: "blogger", name: "أدوات Blogger", nameEn: "Blogger Tools", icon: Globe,
    color: "from-orange-400 to-amber-500", description: "أدوات خاصة بـ Blogger",
    tools: [
      { id: "blogger-theme-generator", name: "مولد قوالب Blogger", description: "قوالب بلوجر احترافية", icon: Layout, isCode: true, fields: [{ name: "style", label: "الأسلوب", type: "select", options: [{ value: "magazine", label: "مجلة" }, { value: "blog", label: "مدونة" }, { value: "portfolio", label: "معرض" }], required: true }], promptFn: (i) => `قالب Blogger ${i.style}` },
      { id: "blogger-widget-generator", name: "مولد ودجات", description: "ودجات بلوجر", icon: Wand2, isCode: true, fields: [{ name: "widgetType", label: "النوع", type: "select", options: [{ value: "recent-posts", label: "أحدث المقالات" }, { value: "popular", label: "الأكثر شعبية" }, { value: "categories", label: "التصنيفات" }], required: true }], promptFn: (i) => `ودجت ${i.widgetType} لبلوجر` },
      { id: "blogger-page-builder", name: "بناء صفحات", description: "صفحات ثابتة", icon: FileText, isCode: true, fields: [{ name: "pageType", label: "النوع", type: "select", options: [{ value: "about", label: "من نحن" }, { value: "contact", label: "اتصل بنا" }, { value: "sitemap", label: "خريطة الموقع" }], required: true }], promptFn: (i) => `صفحة ${i.pageType} لبلوجر` },
      { id: "blog-analyzer", name: "محلل المدونة", description: "تحليل شامل للمدونة", icon: BarChart3, useInternet: true, fields: [{ name: "url", label: "رابط المدونة", type: "input", placeholder: "https://...", required: true }], promptFn: (i) => `حلل المدونة "${i.url}"` },
      { id: "blogger-seo-fixer", name: "إصلاح SEO بلوجر", description: "إصلاح مشاكل SEO", icon: Bug, isCode: true, fields: [{ name: "problem", label: "المشكلة", type: "textarea", placeholder: "صف مشكلة SEO...", required: true }], promptFn: (i) => `حل مشكلة SEO بلوجر: "${i.problem}"` },
      { id: "blogger-builder", name: "بناء بلوجر", description: "بناء مدونة كاملة", icon: Layout, isCode: true, fields: [{ name: "niche", label: "المجال", type: "input", placeholder: "مجال المدونة...", required: true }], promptFn: (i) => `بناء مدونة في "${i.niche}"` },
      { id: "blogger-design-system", name: "نظام تصميم بلوجر", description: "نظام تصميم متكامل", icon: Palette, isCode: true, fields: [{ name: "colors", label: "الألوان", type: "input", placeholder: "#3B82F6, #10B981" }], promptFn: (i) => `نظام تصميم CSS بألوان: ${i.colors || "#3B82F6"}` },
      { id: "blogger-header-generator", name: "مولد الهيدر", description: "هيدر احترافي", icon: Layout, isCode: true, fields: [{ name: "style", label: "الأسلوب", type: "select", options: [{ value: "modern", label: "عصري" }, { value: "classic", label: "كلاسيكي" }], required: true }], promptFn: (i) => `هيدر بلوجر ${i.style}` },
      { id: "blogger-footer-generator", name: "مولد الفوتر", description: "فوتر احترافي", icon: Layout, isCode: true, fields: [{ name: "columns", label: "الأعمدة", type: "select", options: [{ value: "2", label: "2 أعمدة" }, { value: "3", label: "3 أعمدة" }, { value: "4", label: "4 أعمدة" }] }], promptFn: (i) => `فوتر بلوجر ${i.columns || "3"} أعمدة` },
      { id: "blogger-nav-generator", name: "مولد القائمة", description: "قائمة تنقل احترافية", icon: Navigation, isCode: true, fields: [{ name: "style", label: "الأسلوب", type: "select", options: [{ value: "mega-menu", label: "ضخمة" }, { value: "dropdown", label: "منسدلة" }, { value: "sidebar", label: "جانبية" }], required: true }], promptFn: (i) => `قائمة تنقل ${i.style} لبلوجر` },
      { id: "blogger-troubleshoot", name: "حل مشاكل بلوجر", description: "تشخيص وحل المشاكل", icon: Bug, fields: [{ name: "problem", label: "المشكلة", type: "textarea", placeholder: "صف المشكلة...", required: true }], promptFn: (i) => `حل مشكلة بلوجر: "${i.problem}"` },
    ],
  },
];

export function getToolCategory(categoryId: string): ToolCategory | undefined {
  return toolCategories.find((c) => c.id === categoryId);
}

export function getTool(categoryId: string, toolId: string): Tool | undefined {
  const cat = getToolCategory(categoryId);
  return cat?.tools.find((t) => t.id === toolId);
}

export function getAllTools(): Tool[] {
  return toolCategories.flatMap((c) => c.tools);
}

export function searchTools(query: string): { tool: Tool; category: ToolCategory }[] {
  const q = query.toLowerCase();
  const results: { tool: Tool; category: ToolCategory }[] = [];
  for (const cat of toolCategories) {
    for (const tool of cat.tools) {
      if (tool.name.toLowerCase().includes(q) || tool.description.toLowerCase().includes(q) || tool.id.includes(q)) {
        results.push({ tool, category: cat });
      }
    }
  }
  return results;
}
