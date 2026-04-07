import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings, ToggleLeft, ToggleRight, Plus, Trash2, Eye, EyeOff,
  Monitor, Smartphone, Globe, RotateCcw, Code2, Layout,
  DollarSign, Shield, FileText, AlertTriangle, CheckCircle2, Copy, Check
} from "lucide-react";
import { useAdSense, type AdSlot } from "../../lib/AdSenseContext";
import { useAuth } from "../../lib/AuthContext";

const positionLabels: Record<string, string> = {
  header: "الهيدر",
  sidebar: "الشريط الجانبي",
  "in-content": "داخل المحتوى",
  "between-sections": "بين الأقسام",
  footer: "الفوتر",
  "tool-result": "بعد النتيجة",
  "article-list": "بين المقالات",
  modal: "مودال",
};

const formatLabels: Record<string, string> = {
  horizontal: "أفقي",
  vertical: "عمودي",
  rectangle: "مستطيل",
  responsive: "متجاوب",
};

const deviceLabels: Record<string, { label: string; icon: typeof Globe }> = {
  all: { label: "الكل", icon: Globe },
  desktop: { label: "سطح المكتب", icon: Monitor },
  mobile: { label: "الموبايل", icon: Smartphone },
};

type Tab = "general" | "slots" | "code" | "compliance" | "preview";

const tabs: { id: Tab; label: string; icon: typeof Settings }[] = [
  { id: "general", label: "الإعدادات العامة", icon: Settings },
  { id: "slots", label: "أماكن الإعلانات", icon: Layout },
  { id: "code", label: "شفرات الإعلانات", icon: Code2 },
  { id: "compliance", label: "الامتثال والسياسات", icon: Shield },
  { id: "preview", label: "معاينة", icon: Eye },
];

export default function AdSenseAdmin() {
  const { user } = useAuth();
  const { settings, updateSettings, updateSlot, addSlot, removeSlot, toggleSlot, resetToDefaults } = useAdSense();
  const [activeTab, setActiveTab] = useState<Tab>("general");
  const [showAddSlot, setShowAddSlot] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  if (user?.role !== "admin") {
    return (
      <div className="text-center py-16">
        <Shield size={48} className="mx-auto mb-3 text-muted-foreground opacity-50" />
        <p className="text-lg font-medium">غير مصرح</p>
        <p className="text-sm text-muted-foreground">هذه الصفحة متاحة فقط للمسؤولين</p>
      </div>
    );
  }

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <DollarSign size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">إدارة الإعلانات</h1>
            <p className="text-sm text-muted-foreground">تحكم كامل في Google AdSense وأماكن الإعلانات</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => updateSettings({ enabled: !settings.enabled })}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              settings.enabled
                ? "bg-green-500/10 text-green-600 border border-green-500/30"
                : "bg-red-500/10 text-red-500 border border-red-500/30"
            }`}
          >
            {settings.enabled ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
            {settings.enabled ? "الإعلانات مفعلة" : "الإعلانات معطلة"}
          </button>
        </div>
      </motion.div>

      {/* Status Banner */}
      {!settings.publisherId && settings.enabled && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400">
          <AlertTriangle size={20} />
          <div>
            <p className="text-sm font-medium">لم يتم إضافة معرّف الناشر</p>
            <p className="text-xs opacity-80">أضف Publisher ID من إعدادات AdSense لتفعيل الإعلانات الحقيقية</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? "bg-primary text-white"
                : "bg-card border border-border hover:bg-muted"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {activeTab === "general" && (
            <GeneralSettings
              settings={settings}
              updateSettings={updateSettings}
              resetToDefaults={resetToDefaults}
            />
          )}
          {activeTab === "slots" && (
            <SlotManager
              slots={settings.adSlots}
              updateSlot={updateSlot}
              toggleSlot={toggleSlot}
              removeSlot={removeSlot}
              addSlot={addSlot}
              showAddSlot={showAddSlot}
              setShowAddSlot={setShowAddSlot}
            />
          )}
          {activeTab === "code" && (
            <CodeManager
              slots={settings.adSlots}
              updateSlot={updateSlot}
              publisherId={settings.publisherId}
              copied={copied}
              onCopy={handleCopy}
            />
          )}
          {activeTab === "compliance" && (
            <ComplianceSettings
              settings={settings}
              updateSettings={updateSettings}
            />
          )}
          {activeTab === "preview" && (
            <AdPreview settings={settings} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── General Settings ────────────────────────────────────────────────────

function GeneralSettings({
  settings,
  updateSettings,
  resetToDefaults,
}: {
  settings: ReturnType<typeof useAdSense>["settings"];
  updateSettings: ReturnType<typeof useAdSense>["updateSettings"];
  resetToDefaults: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-6 space-y-5">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Settings size={20} />
          الإعدادات الأساسية
        </h2>

        <div>
          <label className="block text-sm font-medium mb-1.5">معرّف الناشر (Publisher ID)</label>
          <input
            type="text"
            value={settings.publisherId}
            onChange={(e) => updateSettings({ publisherId: e.target.value })}
            placeholder="ca-pub-XXXXXXXXXXXXXXXX"
            className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/30"
            dir="ltr"
          />
          <p className="text-xs text-muted-foreground mt-1">يمكنك العثور عليه في إعدادات حسابك على Google AdSense</p>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
          <div>
            <p className="text-sm font-medium">الإعلانات التلقائية (Auto Ads)</p>
            <p className="text-xs text-muted-foreground">السماح لـ Google بوضع إعلانات تلقائياً</p>
          </div>
          <button
            onClick={() => updateSettings({ autoAds: !settings.autoAds })}
            className={`p-1 rounded-full transition-colors ${
              settings.autoAds ? "text-green-500" : "text-muted-foreground"
            }`}
          >
            {settings.autoAds ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
          </button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
          <div>
            <p className="text-sm font-medium">وضع الاختبار</p>
            <p className="text-xs text-muted-foreground">عرض إعلانات تجريبية بدلاً من الحقيقية</p>
          </div>
          <button
            onClick={() => updateSettings({ testMode: !settings.testMode })}
            className={`p-1 rounded-full transition-colors ${
              settings.testMode ? "text-amber-500" : "text-muted-foreground"
            }`}
          >
            {settings.testMode ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
          </button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
          <div>
            <p className="text-sm font-medium">موافقة الكوكيز</p>
            <p className="text-xs text-muted-foreground">عرض رسالة الموافقة على الكوكيز للزوار</p>
          </div>
          <button
            onClick={() => updateSettings({ cookieConsent: !settings.cookieConsent })}
            className={`p-1 rounded-full transition-colors ${
              settings.cookieConsent ? "text-green-500" : "text-muted-foreground"
            }`}
          >
            {settings.cookieConsent ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
          </button>
        </div>

        <div className="pt-2 flex justify-between">
          <button
            onClick={resetToDefaults}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <RotateCcw size={14} />
            إعادة الضبط الافتراضي
          </button>
          <div className="text-xs text-muted-foreground">
            آخر تحديث: {new Date(settings.lastUpdated).toLocaleDateString("ar-EG")}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "أماكن الإعلانات", value: settings.adSlots.length, color: "from-blue-500 to-cyan-500" },
          { label: "مفعّل", value: settings.adSlots.filter((s) => s.enabled).length, color: "from-green-500 to-emerald-500" },
          { label: "معطّل", value: settings.adSlots.filter((s) => !s.enabled).length, color: "from-red-500 to-pink-500" },
          { label: "بشفرة", value: settings.adSlots.filter((s) => s.adCode).length, color: "from-amber-500 to-orange-500" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl border border-border p-4">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white font-bold text-lg mb-2`}>
              {stat.value}
            </div>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Slot Manager ────────────────────────────────────────────────────────

function SlotManager({
  slots,
  updateSlot,
  toggleSlot,
  removeSlot,
  addSlot,
  showAddSlot,
  setShowAddSlot,
}: {
  slots: AdSlot[];
  updateSlot: (id: string, updates: Partial<AdSlot>) => void;
  toggleSlot: (id: string) => void;
  removeSlot: (id: string) => void;
  addSlot: (slot: AdSlot) => void;
  showAddSlot: boolean;
  setShowAddSlot: (v: boolean) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">أماكن الإعلانات ({slots.length})</h2>
        <button
          onClick={() => setShowAddSlot(!showAddSlot)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} />
          إضافة مكان جديد
        </button>
      </div>

      {/* Add new slot form */}
      <AnimatePresence>
        {showAddSlot && (
          <NewSlotForm
            onAdd={(slot) => {
              addSlot(slot);
              setShowAddSlot(false);
            }}
            onCancel={() => setShowAddSlot(false)}
          />
        )}
      </AnimatePresence>

      {/* Slots list */}
      <div className="space-y-3">
        {slots.map((slot) => (
          <motion.div
            key={slot.id}
            layout
            className={`bg-card rounded-xl border p-4 transition-colors ${
              slot.enabled ? "border-border" : "border-border opacity-60"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleSlot(slot.id)}
                  className={`p-0.5 rounded-full transition-colors ${
                    slot.enabled ? "text-green-500" : "text-muted-foreground"
                  }`}
                >
                  {slot.enabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                </button>
                <div>
                  <h3 className="font-semibold text-sm">{slot.name}</h3>
                  <div className="flex gap-2 text-xs text-muted-foreground mt-0.5">
                    <span className="px-1.5 py-0.5 rounded bg-muted">{positionLabels[slot.position]}</span>
                    <span className="px-1.5 py-0.5 rounded bg-muted">{formatLabels[slot.format]}</span>
                    <span className="px-1.5 py-0.5 rounded bg-muted">
                      {slot.width === "auto" ? "متجاوب" : `${slot.width}×${slot.height}`}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-muted">{deviceLabels[slot.showOn].label}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setEditingId(editingId === slot.id ? null : slot.id)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  title="تعديل"
                >
                  <Settings size={14} />
                </button>
                <button
                  onClick={() => removeSlot(slot.id)}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                  title="حذف"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Edit form */}
            <AnimatePresence>
              {editingId === slot.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <SlotEditForm slot={slot} updateSlot={updateSlot} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SlotEditForm({ slot, updateSlot }: { slot: AdSlot; updateSlot: (id: string, u: Partial<AdSlot>) => void }) {
  return (
    <div className="pt-3 mt-3 border-t border-border space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium mb-1">الاسم</label>
          <input
            type="text"
            value={slot.name}
            onChange={(e) => updateSlot(slot.id, { name: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">الموقع</label>
          <select
            value={slot.position}
            onChange={(e) => updateSlot(slot.id, { position: e.target.value as AdSlot["position"] })}
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none"
          >
            {Object.entries(positionLabels).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">التنسيق</label>
          <select
            value={slot.format}
            onChange={(e) => updateSlot(slot.id, { format: e.target.value as AdSlot["format"] })}
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none"
          >
            {Object.entries(formatLabels).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">الأجهزة</label>
          <select
            value={slot.showOn}
            onChange={(e) => updateSlot(slot.id, { showOn: e.target.value as AdSlot["showOn"] })}
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none"
          >
            {Object.entries(deviceLabels).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">العرض (px)</label>
          <input
            type="text"
            value={slot.width}
            onChange={(e) => updateSlot(slot.id, { width: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            dir="ltr"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">الارتفاع (px)</label>
          <input
            type="text"
            value={slot.height}
            onChange={(e) => updateSlot(slot.id, { height: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            dir="ltr"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium mb-1">الصفحات (مفصولة بفاصلة)</label>
        <input
          type="text"
          value={slot.pages.join(", ")}
          onChange={(e) => updateSlot(slot.id, { pages: e.target.value.split(",").map((p) => p.trim()).filter(Boolean) })}
          placeholder="all, dashboard, tools, articles, category"
          className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          dir="ltr"
        />
      </div>
    </div>
  );
}

function NewSlotForm({ onAdd, onCancel }: { onAdd: (s: AdSlot) => void; onCancel: () => void }) {
  const [name, setName] = useState("");
  const [position, setPosition] = useState<AdSlot["position"]>("in-content");
  const [format, setFormat] = useState<AdSlot["format"]>("responsive");

  const handleSubmit = () => {
    if (!name) return;
    onAdd({
      id: `custom-${Date.now()}`,
      name,
      position,
      format,
      enabled: true,
      adCode: "",
      width: format === "responsive" ? "auto" : "300",
      height: format === "responsive" ? "auto" : "250",
      showOn: "all",
      pages: ["all"],
    });
  };

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="overflow-hidden"
    >
      <div className="bg-card rounded-xl border border-primary/30 p-4 space-y-3">
        <h3 className="font-semibold text-sm">إضافة مكان إعلان جديد</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1">الاسم</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اسم مكان الإعلان"
              className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">الموقع</label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value as AdSlot["position"])}
              className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none"
            >
              {Object.entries(positionLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">التنسيق</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as AdSlot["format"])}
              className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none"
            >
              {Object.entries(formatLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={onCancel} className="px-4 py-2 rounded-lg text-sm hover:bg-muted transition-colors">
            إلغاء
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <Plus size={14} />
            إضافة
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Code Manager ────────────────────────────────────────────────────────

function CodeManager({
  slots,
  updateSlot,
  publisherId,
  copied,
  onCopy,
}: {
  slots: AdSlot[];
  updateSlot: (id: string, u: Partial<AdSlot>) => void;
  publisherId: string;
  copied: string | null;
  onCopy: (text: string, id: string) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Head Script */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Code2 size={20} />
          شفرة AdSense الرئيسية
        </h2>
        <p className="text-sm text-muted-foreground">
          هذه الشفرة يتم إضافتها تلقائياً في رأس الصفحة عند تفعيل الإعلانات
        </p>
        <div className="relative">
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono overflow-x-auto" dir="ltr">
            <code>{`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId || "ca-pub-XXXXXXXXXXXXXXXX"}"
     crossorigin="anonymous"></script>`}</code>
          </pre>
          <button
            onClick={() => onCopy(
              `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId || "ca-pub-XXXXXXXXXXXXXXXX"}" crossorigin="anonymous"></script>`,
              "head-script"
            )}
            className="absolute top-2 left-2 p-1.5 rounded bg-background/80 hover:bg-muted-foreground/10 text-xs"
          >
            {copied === "head-script" ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
          </button>
        </div>
      </div>

      {/* Individual slot codes */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold">شفرات أماكن الإعلانات</h2>
        <p className="text-sm text-muted-foreground">
          الصق شفرة الإعلان لكل مكان من لوحة تحكم Google AdSense
        </p>
        {slots.map((slot) => (
          <div key={slot.id} className="bg-card rounded-xl border border-border p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${slot.enabled ? "bg-green-500" : "bg-red-500"}`} />
                <h3 className="font-semibold text-sm">{slot.name}</h3>
                <span className="text-xs text-muted-foreground px-1.5 py-0.5 rounded bg-muted">
                  {positionLabels[slot.position]}
                </span>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                slot.adCode ? "bg-green-500/10 text-green-600" : "bg-amber-500/10 text-amber-600"
              }`}>
                {slot.adCode ? "تم إضافة الشفرة" : "بدون شفرة"}
              </span>
            </div>
            <textarea
              value={slot.adCode}
              onChange={(e) => updateSlot(slot.id, { adCode: e.target.value })}
              placeholder={`الصق شفرة إعلان Google AdSense هنا...\n\nمثال:\n<ins class="adsbygoogle"\n     style="display:block"\n     data-ad-client="${publisherId || "ca-pub-XXXXXXXXXXXXXXXX"}"\n     data-ad-slot="XXXXXXXXXX"\n     data-ad-format="auto"></ins>\n<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>`}
              rows={4}
              className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-primary/30"
              dir="ltr"
            />
            {slot.adCode && (
              <div className="flex gap-2">
                <button
                  onClick={() => onCopy(slot.adCode, slot.id)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted-foreground/10 text-xs transition-colors"
                >
                  {copied === slot.id ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                  نسخ
                </button>
                <button
                  onClick={() => updateSlot(slot.id, { adCode: "" })}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-red-500 hover:bg-red-500/10 text-xs transition-colors"
                >
                  <Trash2 size={12} />
                  مسح
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Compliance Settings ─────────────────────────────────────────────────

function ComplianceSettings({
  settings,
  updateSettings,
}: {
  settings: ReturnType<typeof useAdSense>["settings"];
  updateSettings: ReturnType<typeof useAdSense>["updateSettings"];
}) {
  const checks = [
    {
      label: "سياسة الخصوصية",
      description: "صفحة سياسة الخصوصية متاحة ومحدثة",
      ok: !!settings.privacyPolicy,
    },
    {
      label: "شروط الاستخدام",
      description: "صفحة شروط الاستخدام متاحة",
      ok: !!settings.termsOfService,
    },
    {
      label: "موافقة الكوكيز",
      description: "رسالة الموافقة على الكوكيز مفعلة",
      ok: settings.cookieConsent,
    },
    {
      label: "معرّف الناشر",
      description: "تم إضافة Publisher ID صحيح",
      ok: !!settings.publisherId && settings.publisherId.startsWith("ca-pub-"),
    },
    {
      label: "محتوى أصلي",
      description: "المنصة تحتوي على محتوى أصلي وقيم",
      ok: true,
    },
    {
      label: "تصميم متجاوب",
      description: "المنصة تعمل على جميع الأجهزة",
      ok: true,
    },
    {
      label: "سرعة التحميل",
      description: "المنصة تحمل بسرعة مقبولة",
      ok: true,
    },
    {
      label: "تنقل واضح",
      description: "المنصة تحتوي على قائمة تنقل واضحة",
      ok: true,
    },
  ];

  const passedCount = checks.filter((c) => c.ok).length;
  const percentage = Math.round((passedCount / checks.length) * 100);

  return (
    <div className="space-y-6">
      {/* Score */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Shield size={20} />
          جاهزية قبول AdSense
        </h2>
        <div className="flex items-center gap-6">
          <div className={`w-24 h-24 rounded-full border-4 flex items-center justify-center text-2xl font-bold ${
            percentage >= 80 ? "border-green-500 text-green-600" :
            percentage >= 50 ? "border-amber-500 text-amber-600" :
            "border-red-500 text-red-600"
          }`}>
            {percentage}%
          </div>
          <div>
            <p className="text-sm font-medium">
              {percentage >= 80 ? "ممتاز! المنصة جاهزة للتقديم" :
               percentage >= 50 ? "جيد، لكن هناك بعض النقاط للتحسين" :
               "يحتاج تحسين قبل التقديم"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {passedCount} من {checks.length} متطلبات مستوفاة
            </p>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-3">
        <h3 className="font-semibold mb-2">قائمة التحقق</h3>
        {checks.map((check, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            {check.ok ? (
              <CheckCircle2 size={18} className="text-green-500 shrink-0" />
            ) : (
              <AlertTriangle size={18} className="text-amber-500 shrink-0" />
            )}
            <div>
              <p className="text-sm font-medium">{check.label}</p>
              <p className="text-xs text-muted-foreground">{check.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Policy URLs */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-4">
        <h3 className="font-semibold flex items-center gap-2">
          <FileText size={18} />
          روابط السياسات
        </h3>
        <div>
          <label className="block text-xs font-medium mb-1">رابط سياسة الخصوصية</label>
          <input
            type="text"
            value={settings.privacyPolicy}
            onChange={(e) => updateSettings({ privacyPolicy: e.target.value })}
            placeholder="/privacy"
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            dir="ltr"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">رابط شروط الاستخدام</label>
          <input
            type="text"
            value={settings.termsOfService}
            onChange={(e) => updateSettings({ termsOfService: e.target.value })}
            placeholder="/terms"
            className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            dir="ltr"
          />
        </div>
      </div>

      {/* Tips */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-3">
        <h3 className="font-semibold">نصائح لقبول AdSense</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex gap-2"><span className="text-primary">•</span>تأكد من وجود محتوى أصلي كافٍ (15+ مقال على الأقل)</li>
          <li className="flex gap-2"><span className="text-primary">•</span>أضف صفحات سياسة الخصوصية وشروط الاستخدام واتصل بنا</li>
          <li className="flex gap-2"><span className="text-primary">•</span>تأكد من سرعة تحميل الموقع (أقل من 3 ثوانٍ)</li>
          <li className="flex gap-2"><span className="text-primary">•</span>استخدم تصميم متجاوب يعمل على الموبايل</li>
          <li className="flex gap-2"><span className="text-primary">•</span>تأكد من عدم وجود محتوى منسوخ أو مخالف</li>
          <li className="flex gap-2"><span className="text-primary">•</span>أضف قائمة تنقل واضحة وسهلة الاستخدام</li>
          <li className="flex gap-2"><span className="text-primary">•</span>اجعل عمر الموقع 3 أشهر على الأقل</li>
          <li className="flex gap-2"><span className="text-primary">•</span>فعّل SSL (HTTPS) على الموقع</li>
        </ul>
      </div>
    </div>
  );
}

// ─── Ad Preview ──────────────────────────────────────────────────────────

function AdPreview({ settings }: { settings: ReturnType<typeof useAdSense>["settings"] }) {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Eye size={20} />
          معاينة أماكن الإعلانات
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          هذه معاينة تقريبية لمواقع الإعلانات في التخطيط العام للمنصة
        </p>

        {/* Layout Preview */}
        <div className="border-2 border-dashed border-border rounded-xl p-4 space-y-3">
          {/* Header ad */}
          <PreviewSlot
            slots={settings.adSlots.filter((s) => s.position === "header")}
            label="إعلان الهيدر"
            className="h-16"
          />

          <div className="flex gap-3">
            {/* Main content */}
            <div className="flex-1 space-y-3">
              <div className="bg-muted/30 rounded-lg p-4 h-20 flex items-center justify-center text-xs text-muted-foreground">
                محتوى الصفحة الرئيسي
              </div>

              <PreviewSlot
                slots={settings.adSlots.filter((s) => s.position === "in-content")}
                label="إعلان داخل المحتوى"
                className="h-16"
              />

              <div className="bg-muted/30 rounded-lg p-4 h-20 flex items-center justify-center text-xs text-muted-foreground">
                محتوى إضافي
              </div>

              <PreviewSlot
                slots={settings.adSlots.filter((s) => s.position === "between-sections")}
                label="إعلان بين الأقسام"
                className="h-16"
              />

              <PreviewSlot
                slots={settings.adSlots.filter((s) => s.position === "tool-result")}
                label="إعلان بعد النتيجة"
                className="h-16"
              />
            </div>

            {/* Sidebar */}
            <div className="w-48 space-y-3 hidden md:block">
              <PreviewSlot
                slots={settings.adSlots.filter((s) => s.position === "sidebar")}
                label="إعلان الشريط الجانبي"
                className="h-40"
              />
            </div>
          </div>

          {/* Footer ad */}
          <PreviewSlot
            slots={settings.adSlots.filter((s) => s.position === "footer")}
            label="إعلان الفوتر"
            className="h-16"
          />
        </div>
      </div>

      {/* Active slots summary */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold mb-4">ملخص الإعلانات النشطة</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground border-b border-border">
                <th className="text-right pb-2 font-medium">الاسم</th>
                <th className="text-right pb-2 font-medium">الموقع</th>
                <th className="text-right pb-2 font-medium">الأبعاد</th>
                <th className="text-right pb-2 font-medium">الأجهزة</th>
                <th className="text-right pb-2 font-medium">الحالة</th>
                <th className="text-right pb-2 font-medium">الشفرة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {settings.adSlots.map((slot) => (
                <tr key={slot.id}>
                  <td className="py-2 font-medium">{slot.name}</td>
                  <td className="py-2 text-muted-foreground">{positionLabels[slot.position]}</td>
                  <td className="py-2 text-muted-foreground font-mono text-xs">
                    {slot.width === "auto" ? "متجاوب" : `${slot.width}×${slot.height}`}
                  </td>
                  <td className="py-2 text-muted-foreground">{deviceLabels[slot.showOn].label}</td>
                  <td className="py-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                      slot.enabled ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-500"
                    }`}>
                      {slot.enabled ? <Eye size={10} /> : <EyeOff size={10} />}
                      {slot.enabled ? "مفعّل" : "معطّل"}
                    </span>
                  </td>
                  <td className="py-2">
                    <span className={`text-xs ${slot.adCode ? "text-green-600" : "text-amber-600"}`}>
                      {slot.adCode ? "موجودة" : "فارغة"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PreviewSlot({ slots, label, className }: { slots: AdSlot[]; label: string; className?: string }) {
  const enabledSlots = slots.filter((s) => s.enabled);
  const hasCode = enabledSlots.some((s) => s.adCode);

  return (
    <div className={`rounded-lg border-2 border-dashed flex items-center justify-center text-xs font-medium ${className} ${
      enabledSlots.length === 0
        ? "border-gray-300/30 text-gray-400/50 bg-gray-100/10 dark:bg-gray-800/10"
        : hasCode
          ? "border-green-400/50 text-green-600/70 bg-green-50/30 dark:bg-green-900/10"
          : "border-amber-400/50 text-amber-600/70 bg-amber-50/30 dark:bg-amber-900/10"
    }`}>
      <div className="text-center">
        <p>{label}</p>
        <p className="text-[10px] opacity-60 mt-0.5">
          {enabledSlots.length === 0 ? "معطّل" : `${enabledSlots.length} إعلان${hasCode ? " (بشفرة)" : ""}`}
        </p>
      </div>
    </div>
  );
}
