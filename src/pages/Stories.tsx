import { ArrowRight, ArrowUpRight, BookOpenText } from "lucide-react";
import { useArchiveGames } from "../lib/archiveGames";
import { useNav } from "../lib/nav";
import { PageHeader, RatingMark, Reveal, StatusMark } from "../components/ui";

export default function Stories() {
  const { navigate } = useNav();
  const { games } = useArchiveGames();
  const storyGames = games.filter((game) => game.status !== "Want to Play");

  return (
    <>
      <PageHeader
        index="03"
        kicker="Stories"
        title={
          <>
            The <span className="italic text-amber">Stories</span>
          </>
        }
        intro="The heart of the archive. Every shelved game, retold as it was lived — how it was found, the world it built, the people inside it, and what remained after the credits."
      >
        <div className="text-right">
          <p className="font-display text-6xl font-light text-ivory">{storyGames.length}</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-faint">
            Stories told
          </p>
        </div>
      </PageHeader>

      <main className="mx-auto w-full max-w-[1500px] px-5 pb-28 md:px-10">
        <div className="border-b border-line">
          {storyGames.map((g, i) => (
            <Reveal key={g.slug} delay={Math.min(i * 0.05, 0.2)}>
              <article
                className="group grid cursor-pointer grid-cols-12 items-center gap-4 border-t border-line py-6 transition-colors duration-500 first:border-t-0 hover:bg-charcoal/60 md:gap-6 md:py-8"
                onClick={() => navigate("story", g.slug)}
                tabIndex={0}
                role="link"
                aria-label={`Read the story of ${g.title}`}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("story", g.slug))}
              >
                <span className="col-span-2 pl-1 font-mono text-[10px] tracking-[0.3em] text-faint transition-colors group-hover:text-amber sm:col-span-1 md:pl-3">
                  {g.index}
                </span>

                <div className="relative col-span-4 hidden aspect-[16/10] overflow-hidden sm:block md:col-span-3 lg:col-span-2">
                  <img
                    src={g.cover}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1300ms] group-hover:scale-[1.08]"
                  />
                </div>

                <div className="col-span-10 sm:col-span-7 md:col-span-6 lg:col-span-7">
                  <h2 className="font-display text-[26px] font-medium leading-tight text-ivory transition-colors duration-300 group-hover:text-amber md:text-4xl">
                    {g.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 max-w-xl font-display text-sm italic leading-relaxed text-grey md:text-[15px]">
                    “{g.tagline}”
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
                      {g.genre} — {g.year}
                    </span>
                    <StatusMark status={g.status} />
                  </div>
                </div>

                <div className="col-span-12 flex items-center justify-between pl-1 sm:col-span-12 md:col-span-2 md:flex-col md:items-end md:gap-3 md:pl-0 md:pr-3">
                  <RatingMark rating={g.rating} />
                  <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-grey transition-colors group-hover:text-amber">
                    <BookOpenText size={13} className="hidden md:block" />
                    Read
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-dashed border-line p-6 md:flex-row md:items-center md:p-8">
            <div>
              <p className="font-display text-xl text-ivory">One story is still unwritten.</p>
              <p className="mt-1 max-w-lg text-sm leading-relaxed text-grey">
                Hollow Cartographer waits on the “Want to Play” shelf — its page is a blank
                leaf, kept deliberately empty until the journey begins.
              </p>
            </div>
            <button
              onClick={() => navigate("story", "hollow-cartographer")}
              className="group inline-flex shrink-0 items-center gap-2 border border-line px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.22em] text-grey transition-colors hover:border-amber hover:text-ivory"
            >
              Visit the blank page
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </main>
    </>
  );
}
