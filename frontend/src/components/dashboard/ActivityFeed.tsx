import { Wrench, FileText, Code2, Clock } from "lucide-react";
import { useActivityLog } from "../../lib/useActivityLog";

const iconMap: Record<string, typeof Wrench> = {
  tool_used: Wrench,
  article_created: FileText,
  code_generated: Code2,
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "الآن";
  if (mins < 60) return `منذ ${mins} دقيقة`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `منذ ${hours} ساعة`;
  const days = Math.floor(hours / 24);
  return `منذ ${days} يوم`;
}

interface ActivityFeedProps {
  limit?: number;
}

export default function ActivityFeed({ limit = 10 }: ActivityFeedProps) {
  const { getRecentActivities } = useActivityLog();
  const activities = getRecentActivities(limit);

  if (activities.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-6 text-center text-muted-foreground">
        <Clock size={32} className="mx-auto mb-2 opacity-50" />
        <p className="text-sm">لا يوجد نشاط بعد</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
        <Clock size={18} />
        سجل النشاط
      </h3>
      <div className="space-y-3">
        {activities.map((act) => {
          const Icon = iconMap[act.action] || Wrench;
          return (
            <div key={act.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon size={14} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{act.tool_used || act.action}</p>
                {act.details && <p className="text-xs text-muted-foreground truncate">{act.details}</p>}
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{timeAgo(act.timestamp)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
