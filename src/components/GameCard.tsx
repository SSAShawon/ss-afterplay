import { motion } from "framer-motion";
import { ArrowUpRight, Bookmark } from "lucide-react";
import type { Game } from "../data/games";
import { useNav } from "../lib/nav";
import { useSavedGames } from "../lib/savedGames";
import { useSitePreferences } from "../lib/sitePreferences";
import ArchiveImage from "./ArchiveImage";
import { RatingMark, StatusMark } from "./ui";

export default function GameCard({ game, offset = false, layout = "grid" }: { game: Game; offset?: boolean; layout?: "grid" | "list" }) {
  const { navigate } = useNav();
  const { saved, toggleSaved } = useSavedGames();
  const { reduceMotion } = useSitePreferences();
  const isSaved = saved.includes(game.slug);

  return (
    <motion.article
      layout
      initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: reduceMotion ? 1 : 0, scale: reduceMotion ? 1 : 0.97 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber ${layout === "list" ? "grid grid-cols-[92px_minmax(0,1fr)] gap-4 border border-line bg-charcoal sm:grid-cols-[128px_minmax(0,1fr)]" : offset ? "md:translate-y-10" : ""}`}
      onClick={() => navigate("story", game.slug)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate("story", game.slug);
        }
      }}
      tabIndex={0}
      role="link"
      aria-label={`${game.title} — read its story`}
    >
      <div className={`relative overflow-hidden bg-charcoal ${layout === "list" ? "min-h-[152px]" : "aspect-[3/4]"}`} >
        <ArchiveImage
          src={game.cover}
          alt={`${game.title} key art`}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/10 to-obsidian/30 opacity-80 transition-opacity duration-700 group-hover:opacity-95"
          aria-hidden
        />
        {/* top row */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-ivory/70">
            Nº {game.index}
          </span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={(event) => { event.stopPropagation(); toggleSaved(game.slug); }} onKeyDown={(event) => event.stopPropagation()} aria-pressed={isSaved} aria-label={isSaved ? `Remove ${game.title} from saved games` : `Save ${game.title} for later`} title={isSaved ? "Remove from saved" : "Save for later"} className={`flex h-8 w-8 items-center justify-center border backdrop-blur-sm transition-colors ${isSaved ? "border-amber bg-amber text-obsidian" : "border-ivory/25 bg-obsidian/50 text-ivory hover:border-amber hover:text-amber"}`}>
              <Bookmark size={14} fill={isSaved ? "currentColor" : "none"} />
            </button>
            <span className="flex h-8 w-8 items-center justify-center border border-ivory/25 bg-obsidian/40 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
        {/* rating */}
        <div className="absolute right-4 top-14 text-right">
          <RatingMark rating={game.rating} />
        </div>
        {/* bottom overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <StatusMark status={game.status} />
          <p className="mt-2 font-display text-[13px] italic leading-snug text-ivory/85 sm:text-[15px] md:translate-y-2 md:text-ivory/0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:text-ivory/90 md:group-focus-within:translate-y-0 md:group-focus-within:text-ivory/90">
            {game.tagline}
          </p>
        </div>
        <span
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-amber transition-transform duration-700 ease-out group-hover:scale-x-100"
          aria-hidden
        />
      </div>

      <div className={layout === "list" ? "flex min-w-0 flex-col justify-center py-3 pr-4" : "pt-4"}>
        <h3 className="font-display text-[18px] font-medium leading-tight text-ivory transition-colors duration-300 group-hover:text-amber sm:text-[21px]">
          {game.title}
        </h3>
        <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-faint">
          {game.genre} — {game.year}
        </p>
        <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-faint/80">{game.platform}</p>
      </div>
    </motion.article>
  );
}
