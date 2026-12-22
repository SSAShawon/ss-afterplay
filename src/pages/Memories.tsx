import type { ComponentType } from "react";
import { ArrowUpRight, CloudRain, Crown, Heart, Shuffle, Sparkles, Swords } from "lucide-react";
import { memories as starterMemories, type MemoryCategory } from "../data/archive";
import { useArchiveContent } from "../lib/useArchiveContent";
import { useNav } from "../lib/nav";
import { Kicker, PageHeader, Reveal } from "../components/ui";

const CATEGORY_ICON: Record<MemoryCategory, ComponentType<{ size?: number | string; className?: string }>> = {
  "Most Emotional Moment": Heart,
  "Best Plot Twist": Shuffle,
  "Most Beautiful Scene": Sparkles,
  "Best Ending": Crown,
  "Most Epic Battle": Swords,
  "Saddest Moment": CloudRain,
};

function CategoryTag({ category }: { category: MemoryCategory }) {
  const Icon = CATEGORY_ICON[category];
  return (
    <span className="inline-flex items-center gap-2 border border-amber/40 bg-obsidian/60 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.22em] text-amber backdrop-blur-sm">
      <Icon size={11} />
      {category}
    </span>
  );
}

export default function Memories() {
  const { navigate } = useNav();
  const memories = useArchiveContent("memories", starterMemories);
  const featured = memories.find((m) => m.featured) ?? memories[0];
  const rest = memories.filter((m) => m.id !== featured.id);

  return (
    <>
      <PageHeader
        index="05"
        kicker="Memories"
        title={
          <>
            Unforgettable <span className="italic text-amber">Moments</span>
          </>
        }
        intro="Not trophies. Not achievements. The scenes that surface uninvited years later — in queues, on trains, in the middle of ordinary Tuesdays. This is where they are kept."
      >
        <div className="text-right">
          <p className="font-display text-6xl font-light text-ivory">{memories.length}</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-faint">
            Moments kept
          </p>
        </div>
      </PageHeader>

      <main className="mx-auto w-full max-w-[1500px] px-5 pb-28 md:px-10">
        {/* Featured memory */}
        <Reveal>
          <article className="group grid overflow-hidden border border-line bg-charcoal lg:grid-cols-12">
            <div className="relative min-h-[300px] overflow-hidden lg:col-span-7">
              <img
                src={featured.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-[1.04]"
              />
              <div className="absolute left-5 top-5">
                <CategoryTag category={featured.category} />
              </div>
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5">
              <Kicker>Kept Forever — Nº 01</Kicker>
              <h2 className="mt-5 font-display text-3xl font-medium leading-tight text-ivory md:text-[40px]">
                {featured.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-grey">
                {featured.description}
              </p>
              <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
                {featured.caption}
              </p>
              <button
                onClick={() => navigate("story", featured.gameSlug)}
                className="group/btn mt-7 inline-flex w-fit items-center gap-2 border border-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-grey transition-colors hover:border-amber hover:text-ivory"
              >
                From {featured.gameTitle}
                <ArrowUpRight size={12} className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </button>
            </div>
          </article>
        </Reveal>

        {/* Memory wall */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((m, i) => (
            <Reveal key={m.id} delay={Math.min(i * 0.06, 0.25)} className={i % 3 === 1 ? "lg:translate-y-8" : ""}>
              <article
                className="group flex h-full cursor-pointer flex-col border border-line bg-charcoal transition-colors duration-500 hover:border-amber/40"
                onClick={() => navigate("story", m.gameSlug)}
                tabIndex={0}
                role="link"
                aria-label={`${m.title} — from ${m.gameTitle}`}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("story", m.gameSlug))}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={m.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1400ms] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" aria-hidden />
                  <div className="absolute left-4 top-4">
                    <CategoryTag category={m.category} />
                  </div>
                  <span className="absolute bottom-3 right-4 font-mono text-[9px] tracking-[0.26em] text-ivory/60">
                    Nº {String(i + 2).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="font-display text-[22px] font-medium leading-tight text-ivory transition-colors group-hover:text-amber">
                    {m.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-grey">
                    {m.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-faint">
                      {m.gameTitle}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-20 border-t border-line pt-8 text-center font-display text-xl font-light italic text-grey md:text-2xl">
            More moments are added whenever a game refuses to be forgotten —{" "}
            <span className="text-amber">which is the archive&apos;s only admission rule.</span>
          </p>
        </Reveal>
      </main>
    </>
  );
}
