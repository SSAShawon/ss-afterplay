import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Game } from "../data/games";
import { useNav } from "../lib/nav";
import { RatingMark, StatusMark } from "./ui";

export default function GameCard({ game, offset = false }: { game: Game; offset?: boolean }) {
  const { navigate } = useNav();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber ${offset ? "md:translate-y-10" : ""}`}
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
      <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
        <img
          src={game.cover}
          alt={`${game.title} key art`}
          loading="lazy"
          decoding="async"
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
          <span className="flex h-8 w-8 items-center justify-center border border-ivory/25 bg-obsidian/40 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
            <ArrowUpRight size={14} />
          </span>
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

      <div className="pt-4">
        <h3 className="font-display text-[21px] font-medium leading-tight text-ivory transition-colors duration-300 group-hover:text-amber">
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
