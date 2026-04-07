import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

// ─── Types ───────────────────────────────────────────────────────────────
export interface AdSlot {
  id: string;
  name: string;
  position: "header" | "sidebar" | "in-content" | "between-sections" | "footer" | "tool-result" | "article-list" | "modal";
  format: "horizontal" | "vertical" | "rectangle" | "responsive";
  enabled: boolean;
  adCode: string;
  width: string;
  height: string;
  showOn: "all" | "desktop" | "mobile";
  pages: string[];
}

export interface AdSenseSettings {
  publisherId: string;
  enabled: boolean;
  autoAds: boolean;
  privacyPolicy: string;
  termsOfService: string;
  cookieConsent: boolean;
  adSlots: AdSlot[];
  testMode: boolean;
  lastUpdated: string;
}

// ─── Default Ad Slots ────────────────────────────────────────────────────
const defaultAdSlots: AdSlot[] = [
  {
    id: "header-banner",
    name: "بانر الهيدر",
    position: "header",
    format: "horizontal",
    enabled: true,
    adCode: "",
    width: "728",
    height: "90",
    showOn: "all",
    pages: ["all"],
  },
  {
    id: "sidebar-top",
    name: "الشريط الجانبي - أعلى",
    position: "sidebar",
    format: "rectangle",
    enabled: true,
    adCode: "",
    width: "300",
    height: "250",
    showOn: "desktop",
    pages: ["all"],
  },
  {
    id: "sidebar-bottom",
    name: "الشريط الجانبي - أسفل",
    position: "sidebar",
    format: "vertical",
    enabled: true,
    adCode: "",
    width: "300",
    height: "600",
    showOn: "desktop",
    pages: ["all"],
  },
  {
    id: "in-content-1",
    name: "داخل المحتوى - 1",
    position: "in-content",
    format: "responsive",
    enabled: true,
    adCode: "",
    width: "auto",
    height: "auto",
    showOn: "all",
    pages: ["dashboard", "articles", "tools"],
  },
  {
    id: "between-tools",
    name: "بين الأدوات",
    position: "between-sections",
    format: "horizontal",
    enabled: true,
    adCode: "",
    width: "728",
    height: "90",
    showOn: "all",
    pages: ["tools", "category"],
  },
  {
    id: "after-result",
    name: "بعد النتيجة",
    position: "tool-result",
    format: "responsive",
    enabled: true,
    adCode: "",
    width: "auto",
    height: "auto",
    showOn: "all",
    pages: ["tools"],
  },
  {
    id: "article-list-ad",
    name: "بين المقالات",
    position: "article-list",
    format: "responsive",
    enabled: true,
    adCode: "",
    width: "auto",
    height: "auto",
    showOn: "all",
    pages: ["articles"],
  },
  {
    id: "footer-banner",
    name: "بانر الفوتر",
    position: "footer",
    format: "horizontal",
    enabled: true,
    adCode: "",
    width: "728",
    height: "90",
    showOn: "all",
    pages: ["all"],
  },
  {
    id: "mobile-sticky",
    name: "إعلان ثابت - موبايل",
    position: "footer",
    format: "horizontal",
    enabled: true,
    adCode: "",
    width: "320",
    height: "50",
    showOn: "mobile",
    pages: ["all"],
  },
  {
    id: "modal-ad",
    name: "إعلان المودال",
    position: "modal",
    format: "rectangle",
    enabled: false,
    adCode: "",
    width: "300",
    height: "250",
    showOn: "all",
    pages: ["all"],
  },
];

const defaultSettings: AdSenseSettings = {
  publisherId: "",
  enabled: false,
  autoAds: false,
  privacyPolicy: "/privacy",
  termsOfService: "/terms",
  cookieConsent: true,
  adSlots: defaultAdSlots,
  testMode: true,
  lastUpdated: new Date().toISOString(),
};

const STORAGE_KEY = "masterly_adsense_settings";

function loadSettings(): AdSenseSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as AdSenseSettings;
      return { ...defaultSettings, ...parsed };
    }
  } catch {
    // ignore
  }
  return defaultSettings;
}

function saveSettings(settings: AdSenseSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...settings, lastUpdated: new Date().toISOString() }));
}

// ─── Context ─────────────────────────────────────────────────────────────
interface AdSenseContextType {
  settings: AdSenseSettings;
  updateSettings: (partial: Partial<AdSenseSettings>) => void;
  updateSlot: (slotId: string, updates: Partial<AdSlot>) => void;
  addSlot: (slot: AdSlot) => void;
  removeSlot: (slotId: string) => void;
  toggleSlot: (slotId: string) => void;
  getSlotsByPosition: (position: AdSlot["position"], page?: string) => AdSlot[];
  isAdVisible: (slotId: string, page?: string) => boolean;
  resetToDefaults: () => void;
}

const AdSenseContext = createContext<AdSenseContextType | null>(null);

export function AdSenseProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AdSenseSettings>(loadSettings);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const updateSettings = useCallback((partial: Partial<AdSenseSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const updateSlot = useCallback((slotId: string, updates: Partial<AdSlot>) => {
    setSettings((prev) => ({
      ...prev,
      adSlots: prev.adSlots.map((s) => (s.id === slotId ? { ...s, ...updates } : s)),
    }));
  }, []);

  const addSlot = useCallback((slot: AdSlot) => {
    setSettings((prev) => ({
      ...prev,
      adSlots: [...prev.adSlots, slot],
    }));
  }, []);

  const removeSlot = useCallback((slotId: string) => {
    setSettings((prev) => ({
      ...prev,
      adSlots: prev.adSlots.filter((s) => s.id !== slotId),
    }));
  }, []);

  const toggleSlot = useCallback((slotId: string) => {
    setSettings((prev) => ({
      ...prev,
      adSlots: prev.adSlots.map((s) => (s.id === slotId ? { ...s, enabled: !s.enabled } : s)),
    }));
  }, []);

  const getSlotsByPosition = useCallback(
    (position: AdSlot["position"], page?: string): AdSlot[] => {
      if (!settings.enabled) return [];
      return settings.adSlots.filter((s) => {
        if (!s.enabled) return false;
        if (s.position !== position) return false;
        if (page && !s.pages.includes("all") && !s.pages.includes(page)) return false;
        return true;
      });
    },
    [settings]
  );

  const isAdVisible = useCallback(
    (slotId: string, page?: string): boolean => {
      if (!settings.enabled) return false;
      const slot = settings.adSlots.find((s) => s.id === slotId);
      if (!slot || !slot.enabled) return false;
      if (page && !slot.pages.includes("all") && !slot.pages.includes(page)) return false;
      return true;
    },
    [settings]
  );

  const resetToDefaults = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  return (
    <AdSenseContext.Provider
      value={{
        settings,
        updateSettings,
        updateSlot,
        addSlot,
        removeSlot,
        toggleSlot,
        getSlotsByPosition,
        isAdVisible,
        resetToDefaults,
      }}
    >
      {children}
    </AdSenseContext.Provider>
  );
}

export function useAdSense() {
  const ctx = useContext(AdSenseContext);
  if (!ctx) throw new Error("useAdSense must be used within AdSenseProvider");
  return ctx;
}
