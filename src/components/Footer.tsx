import { ArrowUp } from "lucide-react";
import { NAV_LINKS, useNav } from "../lib/nav";
import { useArchiveGames } from "../lib/archiveGames";

export default function Footer() {
  const { navigate } = useNav();
  const { games } = useArchiveGames();

  return (
    <footer className="border-t border-line bg-abyss">
      <div className="shell pt-14 pb-12 md:pt-16">
        <div className="grid gap-10 pb-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium leading-snug text-ivory md:text-[28px]">
              The game may end.
              <br />
              <span className="font-light italic text-amber">The experience never does.</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-grey">
              A personal archive of games experienced, stories lived and characters
              remembered — kept not as statistics, but as stories.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="meta">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-sm text-grey transition-colors hover:text-amber"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="meta">Latest Additions</p>
            <ul className="mt-5 space-y-3">
              {games.slice(0, 4).map((g) => (
                <li key={g.slug}>
                  <button
                    onClick={() => navigate("story", g.slug)}
                    className="group flex w-full items-baseline justify-between gap-4 text-left"
                  >
                    <span className="font-display text-[15px] text-grey transition-colors group-hover:text-amber">
                      {g.title}
                    </span>
                    <span className="meta">{g.year}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="btn-quiet mt-7"
            >
              <ArrowUp size={12} /> Back to top
            </button>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-xs text-faint md:flex-row md:items-center">
          <span>© 2026 SS AFTERPLAY — A Personal Gaming Archive</span>
          <span>All titles &amp; entries are placeholder samples, awaiting a real library.</span>
        </div>
      </div>
    </footer>
  );
}
