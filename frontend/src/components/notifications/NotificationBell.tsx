import { useState, useRef, useEffect } from "react";
import { Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "achievement" | "admin" | "article";
  is_read: boolean;
  created_date: string;
}

const typeColors: Record<string, string> = {
  info: "bg-blue-500",
  success: "bg-green-500",
  achievement: "bg-yellow-500",
  admin: "bg-purple-500",
  article: "bg-orange-500",
};

function getNotifications(): Notification[] {
  try {
    return JSON.parse(localStorage.getItem("masterly_notifications") || "[]");
  } catch { return []; }
}

function markAsRead(id: string) {
  const notifs = getNotifications().map((n) =>
    n.id === id ? { ...n, is_read: true } : n
  );
  localStorage.setItem("masterly_notifications", JSON.stringify(notifs));
}

export function addNotification(n: Omit<Notification, "id" | "is_read" | "created_date">) {
  const notifs = getNotifications();
  notifs.unshift({
    ...n,
    id: Date.now().toString(),
    is_read: false,
    created_date: new Date().toISOString(),
  });
  localStorage.setItem("masterly_notifications", JSON.stringify(notifs.slice(0, 50)));
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifs, setNotifs] = useState<Notification[]>(getNotifications);
  const ref = useRef<HTMLDivElement>(null);
  const unread = notifs.filter((n) => !n.is_read).length;

  useEffect(() => {
    const interval = setInterval(() => setNotifs(getNotifications()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} className="relative p-2 rounded-lg hover:bg-muted">
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute -top-0.5 -left-0.5 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 top-full mt-2 w-80 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50"
          >
            <div className="p-3 border-b border-border font-semibold text-sm">
              الإشعارات {unread > 0 && `(${unread})`}
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifs.length === 0 ? (
                <p className="p-4 text-sm text-muted-foreground text-center">لا توجد إشعارات</p>
              ) : (
                notifs.slice(0, 20).map((n) => (
                  <button
                    key={n.id}
                    className={`w-full text-right p-3 border-b border-border hover:bg-muted transition-colors ${
                      !n.is_read ? "bg-primary/5" : ""
                    }`}
                    onClick={() => {
                      markAsRead(n.id);
                      setNotifs(getNotifications());
                    }}
                  >
                    <div className="flex items-start gap-2">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${typeColors[n.type] || "bg-gray-500"}`} />
                      <div>
                        <p className="text-sm font-medium">{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
