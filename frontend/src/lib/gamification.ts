export interface Level {
  name: string;
  minXP: number;
  maxXP: number;
  color: string;
}

export const LEVELS: Level[] = [
  { name: "مبتدئ", minXP: 0, maxXP: 100, color: "from-gray-400 to-gray-500" },
  { name: "محترف", minXP: 100, maxXP: 300, color: "from-blue-400 to-blue-600" },
  { name: "خبير", minXP: 300, maxXP: 600, color: "from-purple-400 to-purple-600" },
  { name: "أسطورة", minXP: 600, maxXP: 1000, color: "from-yellow-400 to-amber-500" },
  { name: "نجم", minXP: 1000, maxXP: 2000, color: "from-orange-400 to-red-500" },
  { name: "بطل", minXP: 2000, maxXP: Infinity, color: "from-red-500 to-pink-600" },
];

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  condition: (stats: UserStats) => boolean;
}

export interface UserStats {
  toolsUsed: number;
  articlesCreated: number;
  codeGenerated: boolean;
  streak: number;
  totalXP: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first_tool", name: "أول خطوة", description: "استخدم أول أداة", icon: "🎯", xpReward: 10, condition: (s) => s.toolsUsed >= 1 },
  { id: "tool_5", name: "مستخدم نشط", description: "استخدم 5 أدوات", icon: "⚡", xpReward: 25, condition: (s) => s.toolsUsed >= 5 },
  { id: "tool_20", name: "مستكشف", description: "استخدم 20 أداة", icon: "🧭", xpReward: 50, condition: (s) => s.toolsUsed >= 20 },
  { id: "article_1", name: "كاتب ناشئ", description: "أنشئ أول مقال", icon: "✍️", xpReward: 20, condition: (s) => s.articlesCreated >= 1 },
  { id: "article_5", name: "كاتب محترف", description: "أنشئ 5 مقالات", icon: "📝", xpReward: 75, condition: (s) => s.articlesCreated >= 5 },
  { id: "coder", name: "مبرمج", description: "استخدم أداة برمجة", icon: "💻", xpReward: 15, condition: (s) => s.codeGenerated },
  { id: "streak_3", name: "ملتزم", description: "3 أيام متتالية", icon: "🔥", xpReward: 30, condition: (s) => s.streak >= 3 },
  { id: "xp_500", name: "نجم صاعد", description: "اجمع 500 XP", icon: "⭐", xpReward: 0, condition: (s) => s.totalXP >= 500 },
];

export function getXP(): number {
  return parseInt(localStorage.getItem("masterly-xp") || "0", 10);
}

export function addXP(amount: number): number {
  const current = getXP();
  const newXP = current + amount;
  localStorage.setItem("masterly-xp", String(newXP));
  updateStreak();
  return newXP;
}

export function getCurrentLevel(xp?: number): Level {
  const currentXP = xp ?? getXP();
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (currentXP >= LEVELS[i].minXP) return LEVELS[i];
  }
  return LEVELS[0];
}

export function getLevelProgress(xp?: number): number {
  const currentXP = xp ?? getXP();
  const level = getCurrentLevel(currentXP);
  if (level.maxXP === Infinity) return 100;
  const range = level.maxXP - level.minXP;
  const progress = currentXP - level.minXP;
  return Math.min(100, Math.round((progress / range) * 100));
}

export function getStreak(): number {
  return parseInt(localStorage.getItem("masterly-streak") || "0", 10);
}

function updateStreak() {
  const lastDate = localStorage.getItem("masterly-last-active");
  const today = new Date().toDateString();

  if (lastDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (lastDate === yesterday.toDateString()) {
    const streak = getStreak() + 1;
    localStorage.setItem("masterly-streak", String(streak));
  } else if (lastDate !== today) {
    localStorage.setItem("masterly-streak", "1");
  }

  localStorage.setItem("masterly-last-active", today);
}

export function getUnlockedAchievements(): string[] {
  try {
    return JSON.parse(localStorage.getItem("masterly-achievements") || "[]");
  } catch {
    return [];
  }
}

export function getUserStats(): UserStats {
  return {
    toolsUsed: parseInt(localStorage.getItem("masterly-tools-used") || "0", 10),
    articlesCreated: parseInt(localStorage.getItem("masterly-articles-count") || "0", 10),
    codeGenerated: localStorage.getItem("masterly-code-generated") === "true",
    streak: getStreak(),
    totalXP: getXP(),
  };
}

export function incrementToolsUsed() {
  const count = parseInt(localStorage.getItem("masterly-tools-used") || "0", 10) + 1;
  localStorage.setItem("masterly-tools-used", String(count));
}

export function incrementArticlesCount() {
  const count = parseInt(localStorage.getItem("masterly-articles-count") || "0", 10) + 1;
  localStorage.setItem("masterly-articles-count", String(count));
}

export function setCodeGenerated() {
  localStorage.setItem("masterly-code-generated", "true");
}

export function checkAndUnlockAchievements(): Achievement[] {
  const stats = getUserStats();
  const unlocked = getUnlockedAchievements();
  const newAchievements: Achievement[] = [];

  for (const achievement of ACHIEVEMENTS) {
    if (!unlocked.includes(achievement.id) && achievement.condition(stats)) {
      unlocked.push(achievement.id);
      newAchievements.push(achievement);
      if (achievement.xpReward > 0) {
        addXP(achievement.xpReward);
      }
    }
  }

  localStorage.setItem("masterly-achievements", JSON.stringify(unlocked));
  return newAchievements;
}
