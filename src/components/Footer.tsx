import { ArrowUp } from "lucide-react";
import { NAV_LINKS, useNav } from "../lib/nav";
import { useArchiveGames } from "../lib/archiveGames";

export default function Footer() {
  const { navigate } = useNav();
  const { games } = useArchiveGames();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-abyss">
      <div className="mx-auto w-full max-w-[1500px] px-5 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 pb-16 md:grid-cols-12 md:pb-20">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium leading-snug text-ivory">
              “The game may end.
              <br />
              <span className="italic text-amber">The experience never does.</span>”
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-grey">
              SS AFTERPLAY is a personal archive of games experienced, stories lived and
              characters remembered — kept not as statistics, but as stories.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="group flex items-baseline gap-3 text-sm text-grey transition-colors hover:text-ivory"
                  >
                    <span className="font-mono text-[9px] tracking-[0.2em] text-amber/70">
                      {link.index}
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {link.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
              Latest Additions
            </p>
            <ul className="mt-5 space-y-3">
              {games.slice(0, 4).map((g) => (
                <li key={g.slug}>
                  <button
                    onClick={() => navigate("story", g.slug)}
                    className="group flex w-full items-baseline justify-between gap-4 text-left"
                  >
                    <span className="font-display text-[15px] text-grey transition-colors group-hover:text-ivory">
                      {g.title}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-faint">
                      {g.year}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="mt-8 inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.24em] text-grey transition-colors hover:border-amber hover:text-ivory"
            >
              <ArrowUp size={12} /> Back to top
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none px-2" aria-hidden>
        <p className="text-outline whitespace-nowrap text-center font-display text-[13.5vw] font-semibold leading-[0.8] tracking-tight">
          AFTERPLAY
        </p>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1500px] flex-col items-start justify-between gap-3 px-5 py-6 font-mono text-[9px] uppercase tracking-[0.22em] text-faint md:flex-row md:items-center md:px-10">
          <span>© MMXXVI SS AFTERPLAY — A Personal Gaming Archive</span>
          <span className="normal-case tracking-normal text-faint/80 font-sans text-[11px]">
            All titles &amp; entries are placeholder samples, awaiting a real library.
          </span>
        </div>
      </div>
    </footer>
  );
}
