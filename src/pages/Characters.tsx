import { useMemo, useState } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { characters as starterCharacters } from "../data/archive";
import { useArchiveContent } from "../lib/useArchiveContent";
import { useNav } from "../lib/nav";
import { PageHeader, Reveal } from "../components/ui";

export default function Characters() {
  const { navigate } = useNav();
  const characters = useArchiveContent("characters", starterCharacters);
  const [gameFilter, setGameFilter] = useState<string>("All");

  const gameTitles = useMemo(
    () => ["All", ...Array.from(new Set(characters.map((c) => c.gameTitle)))],
    []
  );
  const visible = characters.filter(
    (c) => gameFilter === "All" || c.gameTitle === gameFilter
  );
  const featured = visible.filter((c) => c.featured);
  const rest = visible.filter((c) => !c.featured);

  return (
    <>
      <PageHeader
        index="04"
        kicker="Characters"
        title={
          <>
            The <span className="italic text-amber">Remembered</span>
          </>
        }
        intro="Games are populated by people — some stay with you longer than people do. These are the ones this archive refuses to forget: who they were, what they meant, and the lines they left behind."
      >
        <div className="text-right">
          <p className="font-display text-6xl font-light text-ivory">{characters.length}</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-faint">
            Kept in memory
          </p>
        </div>
      </PageHeader>

      <main className="mx-auto w-full max-w-[1500px] px-5 pb-28 md:px-10">
        {/* Filter */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-2 border-b border-line pb-6" role="tablist" aria-label="Filter characters by game">
            {gameTitles.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={gameFilter === t}
                onClick={() => setGameFilter(t)}
                className={`border px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-all duration-300 ${
                  gameFilter === t
                    ? "border-amber bg-amber/10 text-ivory"
                    : "border-line text-grey hover:border-ivory/30 hover:text-ivory"
                }`}
              >
                {t === "All" ? "All Games" : t}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Featured pair */}
        {featured.length > 0 && (
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {featured.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.1}>
                <article className="group border border-line bg-charcoal">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={c.portrait}
                      alt={`Portrait of ${c.name}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1500ms] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" aria-hidden />
                    <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.28em] text-amber">
                      Remembered Nº {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h2 className="font-display text-3xl font-medium text-ivory md:text-4xl">
                          {c.name}
                        </h2>
                        <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.24em] text-amber">
                          {c.role}
                        </p>
                      </div>
                      <button
                        onClick={() => navigate("story", c.gameSlug)}
                        className="group/link inline-flex items-center gap-1.5 border border-line px-3 py-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-grey transition-colors hover:border-amber hover:text-ivory"
                      >
                        {c.gameTitle}
                        <ArrowUpRight size={11} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      </button>
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-grey">{c.background}</p>
                    <p className="mt-4 font-display text-[16px] italic leading-relaxed text-ivory/85">
                      {c.impression}
                    </p>
                    {c.quote && (
                      <blockquote className="mt-6 flex gap-4 border-l-2 border-amber bg-obsidian/60 px-5 py-4">
                        <Quote size={16} className="mt-1 shrink-0 rotate-180 text-amber" aria-hidden />
                        <p className="font-display text-[15px] italic leading-relaxed text-ivory/80">
                          {c.quote}
                        </p>
                      </blockquote>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Rest of the remembered */}
        {rest.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((c, i) => (
              <Reveal key={c.id} delay={Math.min(i * 0.07, 0.2)}>
                <article className="group grid h-full grid-cols-5 border border-line bg-charcoal transition-colors duration-500 hover:border-amber/40">
                  <div className="relative col-span-2 overflow-hidden">
                    <img
                      src={c.portrait}
                      alt={`Portrait of ${c.name}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1400ms] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal/30" aria-hidden />
                  </div>
                  <div className="col-span-3 flex flex-col p-5 md:p-6">
                    <h3 className="font-display text-[22px] font-medium leading-tight text-ivory transition-colors group-hover:text-amber md:text-2xl">
                      {c.name}
                    </h3>
                    <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.22em] text-amber">
                      {c.role}
                    </p>
                    <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-grey">
                      {c.background}
                    </p>
                    <p className="mt-3 line-clamp-3 font-display text-sm italic leading-relaxed text-ivory/75">
                      {c.impression}
                    </p>
                    {c.quote && (
                      <p className="mt-4 border-l border-amber/60 pl-3 font-display text-[13px] italic leading-relaxed text-ivory/60">
                        “{c.quote}”
                      </p>
                    )}
                    <button
                      onClick={() => navigate("story", c.gameSlug)}
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-faint transition-colors hover:text-amber"
                    >
                      From {c.gameTitle}
                      <ArrowUpRight size={11} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {visible.length === 0 && (
          <p className="mt-16 text-center font-display text-2xl italic text-grey">
            No one from that world is filed here yet.
          </p>
        )}
      </main>
    </>
  );
}
