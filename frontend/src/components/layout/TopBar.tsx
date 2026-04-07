import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, Sun, Moon, User } from "lucide-react";
import { useTheme } from "../../lib/themeProvider";
import { useAuth } from "../../lib/AuthContext";
import { searchTools } from "../../lib/toolsData";
import NotificationBell from "../notifications/NotificationBell";
import XPBar from "../gamification/XPBar";

interface TopBarProps {
  onToggleSidebar: () => void;
}

export default function TopBar({ onToggleSidebar }: TopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const results = query.length >= 2 ? searchTools(query).slice(0, 8) : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setShowResults(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-card/80 backdrop-blur border-b border-border px-4 py-3">
      <div className="flex items-center gap-3">
        {/* Mobile menu */}
        <button onClick={onToggleSidebar} className="lg:hidden p-2 rounded-lg hover:bg-muted">
          <Menu size={20} />
        </button>

        {/* Search */}
        <div ref={ref} className="relative flex-1 max-w-md">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="ابحث في الأدوات..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowResults(true); }}
            onFocus={() => setShowResults(true)}
            className="w-full pr-10 pl-4 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          {showResults && results.length > 0 && (
            <div className="absolute top-full right-0 left-0 mt-1 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
              {results.map(({ tool, category }) => (
                <button
                  key={`${category.id}-${tool.id}`}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted text-right"
                  onClick={() => {
                    navigate(`/tools/${category.id}/${tool.id}`);
                    setQuery("");
                    setShowResults(false);
                  }}
                >
                  <tool.icon size={16} className="text-primary shrink-0" />
                  <div>
                    <p className="font-medium">{tool.name}</p>
                    <p className="text-xs text-muted-foreground">{category.name}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <XPBar compact />

          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-muted" title="تبديل الثيم">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <NotificationBell />

          <Link to="/profile" className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User size={16} className="text-primary" />
            </div>
            <span className="text-sm font-medium hidden sm:block">{user?.name}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
