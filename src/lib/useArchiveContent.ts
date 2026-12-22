import { useEffect, useState } from "react";

/** Load an editable public archive section, falling back to bundled starter content. */
export function useArchiveContent<T>(kind: "characters" | "memories" | "journal" | "timeline", fallback: T[]): T[] {
  const [items, setItems] = useState(fallback);
  useEffect(() => {
    let active = true;
    fetch(`/api/content?kind=${encodeURIComponent(kind)}`, { headers: { Accept: "application/json" } })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Content API unavailable")))
      .then((result: { entries?: (T & { id?: string })[]; hiddenIds?: string[] }) => {
        if (!active) return;
        const hidden = new Set(result.hiddenIds ?? []);
        const byId = new Map<string, T & { id?: string }>();
        fallback.forEach((item) => { const id = (item as T & { id?: string }).id; if (id && !hidden.has(id)) byId.set(id, item as T & { id?: string }); });
        (result.entries ?? []).forEach((item) => { if (item.id) byId.set(item.id, item); });
        setItems(Array.from(byId.values()) as T[]);
      })
      .catch(() => { /* Keep the bundled archive available if the API is not configured. */ });
    return () => { active = false; };
  }, [kind, fallback]);
  return items;
}
