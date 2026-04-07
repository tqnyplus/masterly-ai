import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { getToolCategory } from "../../lib/toolsData";
import { cn } from "../../lib/utils";

export default function ToolSidebar() {
  const { categoryId, toolId } = useParams();
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");

  const category = categoryId ? getToolCategory(categoryId) : null;
  if (!category) return null;

  const filtered = search
    ? category.tools.filter((t) =>
        t.name.includes(search) || t.description.includes(search)
      )
    : category.tools;

  return (
    <AnimatePresence initial={false}>
      <motion.div
        animate={{ width: collapsed ? 0 : 256 }}
        className="shrink-0 overflow-hidden border-l border-border bg-card/50"
      >
        <div className="w-64 p-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm">{category.name}</h3>
            <button onClick={() => setCollapsed(true)} className="p-1 rounded hover:bg-muted">
              <ChevronLeft size={16} />
            </button>
          </div>
          <div className="relative mb-3">
            <Search size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="بحث..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-8 pl-3 py-1.5 rounded-lg bg-muted text-sm border border-border focus:outline-none focus:ring-1 focus:ring-primary/30"
            />
          </div>
          <div className="space-y-1">
            {filtered.map((tool) => (
              <Link
                key={tool.id}
                to={`/tools/${category.id}/${tool.id}`}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                  toolId === tool.id
                    ? "bg-primary/10 text-primary font-medium"
                    : "hover:bg-muted text-muted-foreground"
                )}
              >
                <tool.icon size={14} />
                <span className="truncate">{tool.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          className="shrink-0 w-8 flex items-center justify-center border-l border-border hover:bg-muted"
        >
          <ChevronRight size={16} />
        </button>
      )}
    </AnimatePresence>
  );
}
