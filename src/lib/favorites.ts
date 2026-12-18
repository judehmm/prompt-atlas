import { useEffect, useState } from "react";

// Browser-only for now; swap for a Supabase table once accounts exist.
export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try { const saved: unknown = JSON.parse(localStorage.getItem("favorites") ?? "[]"); setIds(Array.isArray(saved) ? saved.filter((id): id is string => typeof id === "string") : []); } catch { setIds([]); }
  }, []);
  const toggle = (id: string) =>
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("favorites", JSON.stringify(next));
      return next;
    });
  return { ids, toggle, has: (id: string) => ids.includes(id) };
}
