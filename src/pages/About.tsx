import { ArrowRight, ArrowUpRight, Check, Feather, X } from "lucide-react";
import { timeline as starterTimeline } from "../data/archive";
import { useArchiveContent } from "../lib/useArchiveContent";
import { useNav } from "../lib/nav";
import { Kicker, PageHeader, Reveal } from "../components/ui";

function IsIsNot() {
  const is = [
    "A record of worlds explored and stories lived",
    "A place where characters are remembered by name",
    "Written slowly, by hand, after the credits",
    "Honest about unfinished and abandoned journeys",
  ];
  const isNot = [
    "A statistics dashboard or hours-played tracker",
    "A review site chasing scores and rankings",
    "A completion log, trophy case, or backlog manager",
    "Finished — archives, like players, keep going",
  ];
  return (
    <section className="mx-auto w-full max-w-[1500px] px-5 py-16 md:px-10 md:py-20">
      <div className="grid gap-px border border-line bg-line md:grid-cols-2">
        <Reveal className="bg-obsidian">
          <div className="p-7 md:p-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber">
              What This Archive Is
            </p>
            <ul className="mt-7 space-y-5">
              {is.map((t) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-amber/50 text-amber">
                    <Check size={12} />
                  </span>
                  <span className="font-display text-lg leading-snug text-ivory md:text-xl">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="bg-obsidian">
          <div className="p-7 md:p-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
              What It Is Not
            </p>
            <ul className="mt-7 space-y-5">
              {isNot.map((t) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line text-faint">
                    <X size={12} />
                  </span>
                  <span className="font-display text-lg leading-snug text-grey md:text-xl">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Timeline() {
  const timeline = useArchiveContent("timeline", starterTimeline);
  const { navigate } = useNav();
  return (
    <section className="mx-auto w-full max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
      <Reveal>
        <Kicker>The Journey So Far</Kicker>
        <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-ivory md:text-6xl">
          Eras of a <span className="italic text-amber">gaming life</span>
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-grey">
          Not a statistics dashboard — a chronology of thresholds. Each era below is a
          placeholder shape, waiting to be replaced by the real milestones of an actual
          journey.
        </p>
      </Reveal>

      <div className="relative mt-16">
        <span className="absolute left-[7px] top-0 h-full w-px bg-line md:left-1/2" aria-hidden />
        {timeline.map((era, i) => {
          const leftSide = i % 2 === 0;
          return (
            <Reveal key={era.id} delay={0.05}>
              <div
                className={`relative mb-12 pl-10 md:mb-16 md:w-1/2 md:pl-0 ${
                  leftSide ? "md:pr-14" : "md:ml-auto md:pl-14"
                }`}
              >
                <span
                  className={`absolute top-2 h-[15px] w-[15px] rotate-45 border border-amber bg-obsidian ${
                    leftSide
                      ? "left-0 md:-right-[8px] md:left-auto"
                      : "left-0 md:-left-[7px]"
                  }`}
                  aria-hidden
                />
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber">
                  {era.years}
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium text-ivory md:text-4xl">
                  {era.title}
                </h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-grey">
                  {era.text}
                </p>
                {era.gameSlug && (
                  <button
                    onClick={() => navigate("story", era.gameSlug)}
                    className="group mt-5 inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-grey transition-colors hover:border-amber hover:text-ivory"
                  >
                    Era marker — {era.gameTitle}
                    <ArrowUpRight size={11} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default function About() {
  const { navigate } = useNav();
  return (
    <>
      <PageHeader
        index="07"
        kicker="About"
        title={
          <>
            About the <span className="italic text-amber">Archive</span>
          </>
        }
        intro="SS AFTERPLAY is the museum one player built for the games that built them. This page explains why it exists, what it refuses to be, and how the journey unfolded."
      />

      <main>
        <section className="mx-auto w-full max-w-[1500px] px-5 pt-14 md:px-10 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-3xl font-light leading-[1.3] text-ivory md:text-[40px]">
                I can navigate cities I explored in games a decade ago more confidently than
                streets I have actually lived on.{" "}
                <em className="text-amber">That is not a failure of memory. That is evidence.</em>
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="space-y-5 text-[15.5px] leading-[1.9] text-grey">
                <p>
                  Evidence that parts of a life genuinely happen inside games — in their
                  worlds, among their people, along their roads. Those hours deserve better
                  than a playtime counter. They deserve sentences.
                </p>
                <p>
                  So this archive keeps them the way museums keep anything precious: one
                  object at a time, with a label, a story, and a quiet room to stand in.
                  Every game here is shelved by what it meant — never by how long it took,
                  how rare its trophies were, or what it scored elsewhere.
                </p>
                <p className="font-display text-lg italic text-ivory/85">
                  The game may end. The experience never does. Everything here is an attempt
                  to behave as if that is true.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <IsIsNot />
        <Timeline />

        {/* Placeholder note */}
        <section className="mx-auto w-full max-w-[1500px] px-5 pb-16 md:px-10">
          <Reveal>
            <div className="flex flex-col gap-6 border border-dashed border-amber/40 bg-charcoal/50 p-7 md:flex-row md:items-center md:p-10">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-amber/50 text-amber">
                <Feather size={18} strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber">
                  A Note on Placeholder Content
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-grey">
                  Every title, story, character and journal entry in this archive is a
                  fictional placeholder, written to demonstrate the structure and tone of the
                  real thing. They are deliberately easy to replace: swap the data, keep the
                  design, and SS AFTERPLAY becomes the record of an actual gaming life.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Closing CTA */}
        <section className="border-t border-line">
          <div className="mx-auto flex w-full max-w-[1500px] flex-col items-start gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-10 md:py-20">
            <Reveal>
              <h2 className="max-w-xl font-display text-4xl font-medium leading-tight text-ivory md:text-5xl">
                The shelves are open. <span className="italic text-amber">Wander slowly.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <button
                onClick={() => navigate("collection")}
                className="group inline-flex items-center gap-3 bg-amber px-7 py-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
              >
                Enter the Collection
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
