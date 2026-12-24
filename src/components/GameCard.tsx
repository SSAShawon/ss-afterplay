import { motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import type { Game } from "../data/games";
import { useNav } from "../lib/nav";
import { useSavedGames } from "../lib/savedGames";
import { useSitePreferences } from "../lib/sitePreferences";
import ArchiveImage from "./ArchiveImage";
import { StatusMark } from "./ui";

export default function GameCard({ game, layout = "grid" }: { game: Game; layout?: "grid" | "list" }) {
  const { navigate } = useNav();
  const { saved, toggleSaved } = useSavedGames();
  const { reduceMotion } = useSitePreferences();
  const isSaved = saved.includes(game.slug);

  const isList = layout === "list";

  return (
    <motion.article
      layout
      initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: reduceMotion ? 1 : 0, scale: reduceMotion ? 1 : 0.98 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.4 }}
      className={`group cursor-pointer border border-line bg-charcoal transition-colors duration-300 hover:border-amber/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber ${
        isList ? "grid grid-cols-[92px_minmax(0,1fr)] gap-4 p-3 sm:grid-cols-[112px_minmax(0,1fr)]" : "flex flex-col overflow-hidden"
      }`}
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
      <div className={`relative overflow-hidden bg-coal ${isList ? "min-h-[132px]" : "aspect-[3/4]"}`}>
        <ArchiveImage
          src={game.cover}
          alt={`${game.title} key art`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-obsidian/20" aria-hidden />
        <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.16em] text-ivory/80">
          {game.index}
        </span>
        <button
          type="button"
          onClick={(event) => { event.stopPropagation(); toggleSaved(game.slug); }}
          onKeyDown={(event) => event.stopPropagation()}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${game.title} from saved games` : `Save ${game.title} for later`}
          title={isSaved ? "Remove from saved" : "Save for later"}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center border backdrop-blur-sm transition-colors ${
            isSaved
              ? "border-amber bg-amber text-obsidian"
              : "border-ivory/25 bg-obsidian/50 text-ivory hover:border-amber hover:text-amber"
          }`}
        >
          <Bookmark size={13} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className={isList ? "flex min-w-0 flex-col justify-between py-1 pr-1" : "flex flex-1 flex-col p-4"}>
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[20px] font-medium leading-tight text-ivory transition-colors group-hover:text-amber">
              {game.title}
            </h3>
            <span className="shrink-0 font-display text-[15px] font-medium text-amber">
              {game.rating !== undefined ? game.rating.toFixed(1) : ""}
            </span>
          </div>
          <p className="mt-2 line-clamp-2 font-display text-[13.5px] italic leading-relaxed text-grey">
            “{game.tagline}”
          </p>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-3">
          <StatusMark status={game.status} />
          <span className="meta">{game.genre} · {game.year}</span>
        </div>
      </div>
    </motion.article>
  );
}
