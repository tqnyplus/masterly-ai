import { motion } from "framer-motion";
import { Zap, Flame } from "lucide-react";
import { getXP, getCurrentLevel, getLevelProgress, getStreak } from "../../lib/gamification";

interface XPBarProps {
  compact?: boolean;
}

export default function XPBar({ compact = false }: XPBarProps) {
  const xp = getXP();
  const level = getCurrentLevel();
  const progress = getLevelProgress();
  const streak = getStreak();

  if (compact) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted text-sm">
        <Zap size={14} className="text-yellow-500" />
        <span className="font-semibold">{xp}</span>
        <span className="text-muted-foreground text-xs hidden sm:inline">XP</span>
        {streak > 0 && (
          <span className="flex items-center gap-0.5 text-orange-500">
            <Flame size={12} />
            <span className="text-xs">{streak}</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm">{level.name}</p>
            <p className="text-xs text-muted-foreground">{xp} XP</p>
          </div>
        </div>
        {streak > 0 && (
          <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500">
            <Flame size={16} />
            <span className="text-sm font-semibold">{streak} يوم</span>
          </div>
        )}
      </div>
      <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-l from-yellow-400 to-orange-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <div className="flex justify-between mt-1.5 text-xs text-muted-foreground">
        <span>{level.minXP} XP</span>
        <span>{Math.round(progress)}%</span>
        <span>{level.maxXP} XP</span>
      </div>
    </div>
  );
}
