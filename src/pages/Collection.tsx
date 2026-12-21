import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Grid2X2, LibraryBig, List, Search, X } from "lucide-react";
import { useSavedGames } from "../lib/savedGames";
import { STATUS_ORDER, statusColor, type Status } from "../data/games";
import { useArchiveGames } from "../lib/archiveGames";
import GameCard from "../components/GameCard";
import { PageHeader } from "../components/ui";

type Filter = Status | "All Games";
type Sort = "Curated" | "Newest" | "Oldest" | "Highest Rated" | "A – Z";

const FILTERS: Filter[] = ["All Games", ...STATUS_ORDER];
const SORTS: Sort[] = ["Curated", "Newest", "Oldest", "Highest Rated", "A – Z"];

export default function Collection() {
  const { games } = useArchiveGames();
  const [filter, setFilter] = useState<Filter>("All Games");
  const [query, setQuery] = useState("");
  const [genreFilter, setGenreFilter] = useState("All genres");
  const [platformFilter, setPlatformFilter] = useState("All platforms");
  const [sort, setSort] = useState<Sort>("Curated");
  const [savedOnly, setSavedOnly] = useState(false);
  const [layout, setLayout] = useState<"grid" | "list">(() => {
    try { return localStorage.getItem("ss-afterplay-collection-view") === "list" ? "list" : "grid"; }
    catch { return "grid"; }
  });
  const { saved } = useSavedGames();
  const changeLayout = (next: "grid" | "list") => {
    setLayout(next);
    try { localStorage.setItem("ss-afterplay-collection-view", next); } catch { /* Preference is optional. */ }
  };
  const genres = useMemo(() => ["All genres", ...Array.from(new Set(games.map((game) => game.genre))).sort()], [games]);
  const platforms = useMemo(() => ["All platforms", ...Array.from(new Set(games.map((game) => game.platform))).sort()], [games]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = games.filter((g) => {
      const matchesFilter = filter === "All Games" || g.status === filter;
      const matchesGenre = genreFilter === "All genres" || g.genre === genreFilter;
      const matchesPlatform = platformFilter === "All platforms" || g.platform === platformFilter;
      const matchesSaved = !savedOnly || saved.includes(g.slug);
      const matchesQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.platform.toLowerCase().includes(q) ||
        String(g.year).includes(q);
      return matchesFilter && matchesGenre && matchesPlatform && matchesSaved && matchesQuery;
    });
    switch (sort) {
      case "Newest":
        return [...filtered].sort((a, b) => b.year - a.year);
      case "Oldest":
        return [...filtered].sort((a, b) => a.year - b.year);
      case "Highest Rated":
        return [...filtered].sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
      case "A – Z":
        return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return filtered;
    }
  }, [filter, genreFilter, platformFilter, query, savedOnly, saved, sort, games]);

  const countFor = (f: Filter) =>
    f === "All Games" ? games.length : games.filter((g) => g.status === f).length;
  const clearFilters = () => {
    setFilter("All Games");
    setGenreFilter("All genres");
    setPlatformFilter("All platforms");
    setSavedOnly(false);
    setQuery("");
  };
  const activeFilters = [
    ...(filter !== "All Games" ? [{ label: filter, clear: () => setFilter("All Games" as Filter) }] : []),
    ...(genreFilter !== "All genres" ? [{ label: genreFilter, clear: () => setGenreFilter("All genres") }] : []),
    ...(platformFilter !== "All platforms" ? [{ label: platformFilter, clear: () => setPlatformFilter("All platforms") }] : []),
    ...(savedOnly ? [{ label: "Saved only", clear: () => setSavedOnly(false) }] : []),
    ...(query ? [{ label: `“${query}”`, clear: () => setQuery("") }] : []),
  ];

  return (
    <>
      <PageHeader
        index="02"
        kicker="The Collection"
        title={
          <>
            The <span className="italic text-amber">Collection</span>
          </>
        }
        intro="Every game personally experienced and shelved in this archive — completed, in progress, paused, set aside, or still waiting. This shelf records what was played, never how long it took."
      >
        <div className="text-right">
          <p className="font-display text-6xl font-light text-ivory">{games.length}</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-faint">
            Titles shelved
          </p>
        </div>
      </PageHeader>

      <main className="mx-auto w-full max-w-[1500px] px-5 pb-28 md:px-10">
        {/* Controls */}
        <div>
          <div className="sticky top-[68px] z-30 -mx-5 border-b border-line bg-obsidian/90 px-5 py-4 backdrop-blur-md md:top-[76px] md:-mx-10 md:px-10">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by status">
                {FILTERS.map((f) => {
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(f)}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] transition-all duration-300 ${
                        active
                          ? "border-amber bg-amber/10 text-ivory"
                          : "border-line text-grey hover:border-ivory/30 hover:text-ivory"
                      }`}
                    >
                      {f !== "All Games" && (
                        <span
                          className="h-[5px] w-[5px] rounded-full"
                          style={{ backgroundColor: statusColor[f as Status] }}
                          aria-hidden
                        />
                      )}
                      {f}
                      <span className={active ? "text-amber" : "text-faint"}>{countFor(f)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setSavedOnly((current) => !current)} aria-pressed={savedOnly} className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors ${savedOnly ? "border-amber bg-amber/10 text-amber" : "border-line text-grey hover:border-amber/50 hover:text-ivory"}`}>
                  <Bookmark size={13} fill={savedOnly ? "currentColor" : "none"} />Saved <span className="text-faint">{saved.length}</span>
                </button>
                <div className="flex border border-line" aria-label="Collection layout">
                  <button type="button" aria-label="Grid view" aria-pressed={layout === "grid"} onClick={() => changeLayout("grid")} className={`flex h-9 w-9 items-center justify-center ${layout === "grid" ? "bg-amber/10 text-amber" : "text-grey hover:text-ivory"}`}><Grid2X2 size={14} /></button>
                  <button type="button" aria-label="List view" aria-pressed={layout === "list"} onClick={() => changeLayout("list")} className={`flex h-9 w-9 items-center justify-center ${layout === "list" ? "bg-amber/10 text-amber" : "text-grey hover:text-ivory"}`}><List size={14} /></button>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <label className="group relative block sm:w-56 lg:w-64">
                  <Search
                    size={14}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint transition-colors group-focus-within:text-amber"
                  />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search title, genre, platform…"
                    className="w-full border border-line bg-charcoal py-2.5 pl-10 pr-9 text-sm text-ivory placeholder:text-faint focus:border-amber/60 focus:outline-none"
                    aria-label="Search the collection"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-faint transition-colors hover:text-ivory"
                      aria-label="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </label>

                <label className="flex items-center gap-2">
                  <span className="sr-only">Filter by genre</span>
                  <select value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)} className="w-full cursor-pointer border border-line bg-charcoal px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ivory focus:border-amber/60 focus:outline-none sm:w-auto" aria-label="Filter by genre">
                    {genres.map((genre) => <option key={genre} value={genre} className="bg-charcoal">{genre}</option>)}
                  </select>
                </label>
                <label className="flex items-center gap-2">
                  <span className="sr-only">Filter by platform</span>
                  <select value={platformFilter} onChange={(e) => setPlatformFilter(e.target.value)} className="w-full cursor-pointer border border-line bg-charcoal px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ivory focus:border-amber/60 focus:outline-none sm:w-auto" aria-label="Filter by platform">
                    {platforms.map((platform) => <option key={platform} value={platform} className="bg-charcoal">{platform}</option>)}
                  </select>
                </label>
                <label className="flex items-center gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
                    Sort
                  </span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as Sort)}
                    className="cursor-pointer border border-line bg-charcoal px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory focus:border-amber/60 focus:outline-none"
                    aria-label="Sort games"
                  >
                    {SORTS.map((s) => (
                      <option key={s} value={s} className="bg-charcoal">
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
            {activeFilters.map((item) => <button key={item.label} onClick={item.clear} className="inline-flex items-center gap-2 border border-amber/30 bg-amber/[0.06] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-amber hover:border-amber" aria-label={`Remove filter ${item.label}`}>{item.label}<X size={11} /></button>)}
            <button onClick={clearFilters} className="px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-faint underline decoration-line underline-offset-4 hover:text-ivory">Clear all</button>
          </div>
        )}

        {/* Result count */}
        <p className="mt-8 font-mono text-[9.5px] uppercase tracking-[0.26em] text-faint" role="status">
          Showing {results.length} of {games.length} titles
          {filter !== "All Games" && <> — {filter}</>}
          {genreFilter !== "All genres" && <> — {genreFilter}</>}
          {platformFilter !== "All platforms" && <> — {platformFilter}</>}
          {query && <> — “{query}”</>}
        </p>

        {/* Grid */}
        {results.length > 0 ? (
          <motion.div layout className={`mt-8 pb-10 ${layout === "grid" ? "grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4" : "flex flex-col gap-3"}`}>
            <AnimatePresence mode="popLayout">
              {results.map((g, i) => (
                <GameCard key={g.slug} game={g} offset={layout === "grid" && i % 2 === 1} layout={layout} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-8 flex flex-col items-center border border-dashed border-line px-6 py-20 text-center">
            <LibraryBig size={30} strokeWidth={1.25} className="text-faint" />
            <p className="mt-5 font-display text-2xl text-ivory">Nothing on this shelf</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-grey">
              No titles match that combination. The archive is small and personal — try a
              different shelf, or clear the search.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 border border-amber/60 px-5 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-amber transition-colors hover:bg-amber hover:text-obsidian"
            >
              Reset the shelf
            </button>
          </div>
        )}

        <p className="mt-6 border-t border-line pt-6 font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-faint">
          Placeholder library — every title above is a fictional sample entry demonstrating
          the archive. Replace with your real collection.
        </p>
      </main>
    </>
  );
}
