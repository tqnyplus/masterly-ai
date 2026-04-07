import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, FileText, Star, User, LayoutDashboard, ShieldCheck,
  ChevronRight, Sun, Moon, X, DollarSign
} from "lucide-react";
import { useTheme } from "../../lib/themeProvider";
import { useAuth } from "../../lib/AuthContext";
import { toolCategories } from "../../lib/toolsData";
import { cn } from "../../lib/utils";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const mainLinks = [
  { to: "/", icon: Home, label: "الرئيسية" },
  { to: "/articles", icon: FileText, label: "المقالات" },
  { to: "/favorites", icon: Star, label: "المفضلة" },
];

const profileLinks = [
  { to: "/profile", icon: User, label: "الملف الشخصي" },
  { to: "/dashboard", icon: LayoutDashboard, label: "لوحتي" },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
      isActive
        ? "bg-primary/10 text-primary dark:bg-primary/20"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-72 bg-card border-l border-border flex flex-col",
          "lg:sticky lg:top-0 lg:z-30",
          !open && "max-lg:translate-x-full"
        )}
        initial={false}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
              M
            </div>
            <span className="font-bold text-lg">Masterly</span>
          </div>
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-muted">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          <p className="text-xs text-muted-foreground font-semibold px-4 mb-2">القائمة الرئيسية</p>
          {mainLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass} onClick={onClose}>
              <link.icon size={18} />
              {link.label}
            </NavLink>
          ))}

          <div className="pt-4">
            <p className="text-xs text-muted-foreground font-semibold px-4 mb-2">الأدوات</p>
            {toolCategories.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/tools/${cat.id}`}
                className={linkClass}
                onClick={onClose}
              >
                <cat.icon size={18} />
                <span className="flex-1">{cat.name}</span>
                <ChevronRight size={14} className="text-muted-foreground" />
              </NavLink>
            ))}
          </div>

          <div className="pt-4">
            <p className="text-xs text-muted-foreground font-semibold px-4 mb-2">الحساب</p>
            {profileLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} onClick={onClose}>
                <link.icon size={18} />
                {link.label}
              </NavLink>
            ))}
            {user?.role === "admin" && (
              <>
                <NavLink to="/admin" className={linkClass} onClick={onClose}>
                  <ShieldCheck size={18} />
                  لوحة الأدمن
                </NavLink>
                <NavLink to="/admin/adsense" className={linkClass} onClick={onClose}>
                  <DollarSign size={18} />
                  إدارة الإعلانات
                </NavLink>
              </>
            )}
          </div>
        </nav>

        {/* Theme toggle */}
        <div className="p-4 border-t border-border">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            {theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
