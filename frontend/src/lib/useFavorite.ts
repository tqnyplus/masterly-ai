import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";

interface FavoriteTool {
  tool_id: string;
  tool_name: string;
  tool_category: string;
}

function getFavorites(): FavoriteTool[] {
  try {
    return JSON.parse(localStorage.getItem("masterly-favorites") || "[]");
  } catch {
    return [];
  }
}

function saveFavorites(favs: FavoriteTool[]) {
  localStorage.setItem("masterly-favorites", JSON.stringify(favs));
}

export function useFavorite(toolId: string, toolName: string, toolCategory: string) {
  const [isFav, setIsFav] = useState(false);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    const favs = getFavorites();
    setIsFav(favs.some((f) => f.tool_id === toolId));
  }, [toolId]);

  const toggle = useCallback(() => {
    setIsPending(true);
    const favs = getFavorites();
    const exists = favs.some((f) => f.tool_id === toolId);

    if (exists) {
      const updated = favs.filter((f) => f.tool_id !== toolId);
      saveFavorites(updated);
      setIsFav(false);
      toast.success("تمت إزالة الأداة من المفضلة");
    } else {
      favs.push({ tool_id: toolId, tool_name: toolName, tool_category: toolCategory });
      saveFavorites(favs);
      setIsFav(true);
      toast.success("تمت إضافة الأداة إلى المفضلة");
    }
    setIsPending(false);
  }, [toolId, toolName, toolCategory]);

  return { isFav, toggle, isPending };
}

export function getAllFavorites(): FavoriteTool[] {
  return getFavorites();
}

export function removeFavorite(toolId: string) {
  const favs = getFavorites().filter((f) => f.tool_id !== toolId);
  saveFavorites(favs);
}
