import { motion } from "framer-motion";
import { Trophy, Lock } from "lucide-react";
import { ACHIEVEMENTS, checkAndUnlockAchievements } from "../../lib/gamification";

export default function Achievements() {
  const unlockedAchievements = checkAndUnlockAchievements();
  const unlocked = unlockedAchievements.map((a) => a.id);

  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
        <Trophy size={20} className="text-yellow-500" />
        الإنجازات
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ACHIEVEMENTS.map((ach, idx) => {
          const isUnlocked = unlocked.includes(ach.id);
          return (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`relative p-3 rounded-lg border text-center ${
                isUnlocked
                  ? "bg-yellow-500/10 border-yellow-500/30"
                  : "bg-muted/50 border-border opacity-60"
              }`}
            >
              <div className="text-3xl mb-1">{ach.icon}</div>
              <p className="text-xs font-semibold">{ach.name}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">+{ach.xpReward} XP</p>
              {!isUnlocked && (
                <Lock size={12} className="absolute top-2 left-2 text-muted-foreground" />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
