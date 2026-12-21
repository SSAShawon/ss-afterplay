import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LibraryBig, Search, X } from "lucide-react";
import { games, STATUS_ORDER, statusColor, type Status } from "../data/games";
import GameCard from "../components/GameCard";
import { PageHeader } from "../components/ui";

type Filter = Status | "All Games";
type Sort = "Curated" | "Newest" | "Oldest" | "Highest Rated" | "A – Z";

const FILTERS: Filter[] = ["All Games", ...STATUS_ORDER];
const SORTS: Sort[] = ["Curated", "Newest", "Oldest", "Highest Rated", "A – Z"];

export default function Collection() {
  const [filter, setFilter] = useState<Filter>("All Games");
  const [query, setQuery] = useState("");
  const [genreFilter, setGenreFilter] = useState("All genres");
  const [platformFilter, setPlatformFilter] = useState("All platforms");
  const [sort, setSort] = useState<Sort>("Curated");
  const genres = useMemo(() => ["All genres", ...Array.from(new Set(games.map((game) => game.genre))).sort()], []);
  const platforms = useMemo(() => ["All platforms", ...Array.from(new Set(games.map((game) => game.platform))).sort()], []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = games.filter((g) => {
      const matchesFilter = filter === "All Games" || g.status === filter;
      const matchesGenre = genreFilter === "All genres" || g.genre === genreFilter;
      const matchesPlatform = platformFilter === "All platforms" || g.platform === platformFilter;
      const matchesQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.platform.toLowerCase().includes(q) ||
        String(g.year).includes(q);
      return matchesFilter && matchesGenre && matchesPlatform && matchesQuery;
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
  }, [filter, genreFilter, platformFilter, query, sort]);

  const countFor = (f: Filter) =>
    f === "All Games" ? games.length : games.filter((g) => g.status === f).length;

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
          <motion.div layout className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 pb-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {results.map((g, i) => (
                <GameCard key={g.slug} game={g} offset={i % 2 === 1} />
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
              onClick={() => {
                setFilter("All Games");
                setGenreFilter("All genres");
                setPlatformFilter("All platforms");
                setQuery("");
              }}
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
