import { useEffect, useState } from "react";

const KEY = "ss-afterplay-saved-games";
const EVENT = "ss-afterplay-saved-games-change";

function readSaved(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch { return []; }
}

export function useSavedGames() {
  const [saved, setSaved] = useState<string[]>(readSaved);
  useEffect(() => {
    const refresh = () => setSaved(readSaved());
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const toggleSaved = (slug: string) => {
    const next = saved.includes(slug) ? saved.filter((item) => item !== slug) : [...saved, slug];
    setSaved(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Saved for this render if storage is unavailable. */ }
    window.dispatchEvent(new Event(EVENT));
  };

  return { saved, toggleSaved };
}
