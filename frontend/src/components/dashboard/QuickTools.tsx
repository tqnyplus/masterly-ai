import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { toolCategories } from "../../lib/toolsData";

export default function QuickTools() {
  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <h3 className="font-bold text-lg mb-4">فئات الأدوات</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {toolCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={`/tools/${cat.id}`}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors border border-transparent hover:border-border group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <cat.icon size={24} className="text-white" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{cat.tools.length} أداة</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
