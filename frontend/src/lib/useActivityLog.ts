import { useCallback } from "react";

export interface ActivityEntry {
  id: string;
  action: string;
  tool_used: string;
  details: string;
  timestamp: string;
}

function getActivities(): ActivityEntry[] {
  try {
    return JSON.parse(localStorage.getItem("masterly-activities") || "[]");
  } catch {
    return [];
  }
}

function saveActivities(activities: ActivityEntry[]) {
  localStorage.setItem("masterly-activities", JSON.stringify(activities));
}

export function useActivityLog() {
  const logActivity = useCallback(
    (action: string, tool_used: string, details: string) => {
      try {
        const activities = getActivities();
        const entry: ActivityEntry = {
          id: crypto.randomUUID(),
          action,
          tool_used,
          details,
          timestamp: new Date().toISOString(),
        };
        activities.unshift(entry);
        saveActivities(activities.slice(0, 100));
      } catch {
        // silent fail
      }
    },
    []
  );

  const getRecentActivities = useCallback((limit = 10): ActivityEntry[] => {
    return getActivities().slice(0, limit);
  }, []);

  return { logActivity, getRecentActivities };
}
