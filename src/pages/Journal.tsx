import { ArrowUpRight, Feather } from "lucide-react";
import { journal as starterJournal } from "../data/archive";
import { useArchiveContent } from "../lib/useArchiveContent";
import { useNav } from "../lib/nav";
import { PageHeader, Reveal } from "../components/ui";

export default function Journal() {
  const journal = useArchiveContent("journal", starterJournal);
  const { navigate } = useNav();

  return (
    <>
      <PageHeader
        index="06"
        kicker="Journal"
        title={
          <>
            The <span className="italic text-amber">Journal</span>
          </>
        }
        intro="A private notebook, kept in public view. Thoughts written during and after play — unfinished, unpolished, and closer to the truth for it. Not a feed. A diary."
      >
        <div className="text-right">
          <p className="font-display text-6xl font-light text-ivory">{journal.length}</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-faint">
            Entries written
          </p>
        </div>
      </PageHeader>

      <main className="mx-auto w-full max-w-[1200px] px-5 pb-28 md:px-10">
        {journal.map((entry, i) => (
          <Reveal key={entry.id} delay={Math.min(i * 0.04, 0.15)}>
            <article className="group grid gap-6 border-t border-line py-12 first:border-t-0 md:grid-cols-[170px_1fr] md:gap-10 md:py-14">
              {/* Date rail */}
              <div className="md:pt-2">
                <p className="font-mono text-[10px] tracking-[0.26em] text-amber">
                  {entry.date}
                </p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
                  Entry {String(journal.length - i).padStart(2, "0")}
                </p>
                {entry.gameTitle && (
                  <button
                    onClick={() => entry.gameSlug && navigate("story", entry.gameSlug)}
                    className="mt-5 hidden items-center gap-1.5 border border-line px-3 py-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-grey transition-colors hover:border-amber hover:text-ivory md:inline-flex"
                  >
                    {entry.gameTitle}
                    <ArrowUpRight size={10} />
                  </button>
                )}
              </div>

              {/* Entry body */}
              <div className="max-w-2xl">
                <h2 className="font-display text-[28px] font-medium leading-tight text-ivory transition-colors duration-300 group-hover:text-amber md:text-4xl">
                  {entry.title}
                </h2>
                <div className="mt-5 space-y-5">
                  {entry.body.map((p, j) => (
                    <p
                      key={j}
                      className={`leading-[1.9] text-ivory/75 ${
                        j === 0 ? "text-[16.5px]" : "text-[15.5px]"
                      } ${j === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[52px] first-letter:font-medium first-letter:leading-[0.85] first-letter:text-amber" : ""}`}
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {entry.image && (
                  <figure className="mt-8">
                    <div className="overflow-hidden">
                      <img
                        src={entry.image}
                        alt={entry.imageCaption ?? ""}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-[1400ms] hover:scale-[1.03]"
                      />
                    </div>
                    {entry.imageCaption && (
                      <figcaption className="mt-3 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
                        <span className="h-px w-6 bg-amber/60" aria-hidden />
                        {entry.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {entry.gameTitle && (
                  <button
                    onClick={() => entry.gameSlug && navigate("story", entry.gameSlug)}
                    className="mt-6 inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-grey transition-colors hover:text-amber md:hidden"
                  >
                    Filed under {entry.gameTitle}
                    <ArrowUpRight size={10} />
                  </button>
                )}
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="flex flex-col items-center border-t border-line pt-14 text-center">
            <Feather size={22} strokeWidth={1.25} className="text-amber" />
            <p className="mt-5 max-w-md font-display text-xl font-light italic leading-relaxed text-grey">
              The next entry is written whenever a game gives me something I am not ready to
              forget. <span className="text-ivory">Check back after the next credits roll.</span>
            </p>
          </div>
        </Reveal>
      </main>
    </>
  );
}
