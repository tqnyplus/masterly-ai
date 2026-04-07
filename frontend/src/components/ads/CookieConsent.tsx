import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useAdSense } from "../../lib/AdSenseContext";

const CONSENT_KEY = "masterly_cookie_consent";

export default function CookieConsent() {
  const { settings } = useAdSense();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!settings.cookieConsent) return;
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [settings.cookieConsent]);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  };

  if (!settings.enabled || !settings.cookieConsent) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          dir="rtl"
        >
          <div className="max-w-4xl mx-auto bg-card rounded-2xl border border-border shadow-2xl p-5 md:p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                <Cookie size={20} className="text-amber-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm mb-1">نستخدم ملفات تعريف الارتباط (الكوكيز)</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  نستخدم ملفات تعريف الارتباط لتحسين تجربتك وعرض إعلانات مخصصة عبر Google AdSense.
                  بالنقر على "قبول"، فإنك توافق على استخدام الكوكيز وفقاً لـ{" "}
                  <Link to="/privacy" className="text-primary hover:underline">سياسة الخصوصية</Link>.
                </p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={accept}
                    className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    قبول الكل
                  </button>
                  <button
                    onClick={decline}
                    className="px-5 py-2 rounded-lg bg-muted text-sm font-medium hover:bg-muted-foreground/10 transition-colors"
                  >
                    رفض غير الضرورية
                  </button>
                  <Link
                    to="/privacy"
                    className="px-5 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted transition-colors"
                  >
                    المزيد
                  </Link>
                </div>
              </div>
              <button
                onClick={() => setVisible(false)}
                className="p-1 rounded hover:bg-muted shrink-0"
              >
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
