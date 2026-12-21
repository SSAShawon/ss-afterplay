import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { games as sampleGames, type Game } from "../data/games";

type ArchiveGamesState = { games: Game[]; loading: boolean };
const ArchiveGamesContext = createContext<ArchiveGamesState>({ games: sampleGames, loading: true });

export function mergePublishedGames(base: Game[], published: Game[], hiddenSlugs: string[]) {
  const hidden = new Set(hiddenSlugs);
  const bySlug = new Map<string, Game>();
  base.filter((game) => !hidden.has(game.slug)).forEach((game) => bySlug.set(game.slug, game));
  published.forEach((game) => bySlug.set(game.slug, game));
  return Array.from(bySlug.values()).sort((a, b) => a.index.localeCompare(b.index));
}

export function ArchiveGamesProvider({ children }: { children: ReactNode }) {
  const [published, setPublished] = useState<Game[]>([]);
  const [hiddenSlugs, setHiddenSlugs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = () => fetch("/api/games", { headers: { Accept: "application/json" } })
      .then(async (response) => {
        if (!response.ok) throw new Error("Archive API unavailable");
        return response.json() as Promise<{ games?: Game[]; hiddenSlugs?: string[] }>;
      })
      .then((result) => {
        if (!active) return;
        setPublished(Array.isArray(result.games) ? result.games : []);
        setHiddenSlugs(Array.isArray(result.hiddenSlugs) ? result.hiddenSlugs : []);
      })
      .catch(() => { /* The public archive gracefully falls back to its bundled starter entries. */ })
      .finally(() => { if (active) setLoading(false); });
    const refresh = () => { void load(); };
    window.addEventListener("ss-afterplay-archive-update", refresh);
    void load();
    return () => { active = false; window.removeEventListener("ss-afterplay-archive-update", refresh); };
  }, []);

  const value = useMemo(() => ({ games: mergePublishedGames(sampleGames, published, hiddenSlugs), loading }), [published, hiddenSlugs, loading]);
  return <ArchiveGamesContext.Provider value={value}>{children}</ArchiveGamesContext.Provider>;
}

export function useArchiveGames() {
  return useContext(ArchiveGamesContext);
}
