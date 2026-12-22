import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useArchiveGames } from "../lib/archiveGames";
import { characters as starterCharacters, journal as starterJournal, memories as starterMemories } from "../data/archive";
import { useArchiveContent } from "../lib/useArchiveContent";
import { useNav } from "../lib/nav";
import { useSitePreferences } from "../lib/sitePreferences";
import ArchiveImage from "../components/ArchiveImage";
import { Kicker, RatingMark, Reveal, StatusMark } from "../components/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const { navigate } = useNav();
  const { games } = useArchiveGames();
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const featured = games[0];

  const line = {
    hidden: { y: "110%" },
    show: (i: number) => ({
      y: "0%",
      transition: { duration: 1.1, delay: 0.55 + i * 0.13, ease: EASE },
    }),
  };

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: imgY }} className="absolute inset-0" aria-hidden>
        <motion.div
          initial={{ scale: reduce ? 1 : 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
          className="h-[112%] w-full"
        >
          <ArchiveImage src="/images/home-hero.jpg" alt="" loading="eager" fetchPriority="high" className="h-full w-full object-cover object-center" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-obsidian/45" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-transparent" aria-hidden />

      {/* Vertical side note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-180 font-mono text-[9px] uppercase tracking-[0.42em] text-ivory/50 [writing-mode:vertical-rl] lg:block"
        aria-hidden
      >
        Archive of Played Worlds — Est. MMXXVI
      </motion.p>

      {/* Content */}
      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-end px-5 pb-10 pt-36 md:px-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9, ease: EASE }}
        >
          <Kicker>A Personal Gaming Archive — Vol. 01</Kicker>
        </motion.div>

        <h1 className="mt-6 font-display font-medium leading-[0.98] tracking-tight text-ivory">
          <span className="block overflow-hidden pb-1">
            <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block text-[11.5vw] sm:text-7xl lg:text-[104px] xl:text-[118px]">
              NOT EVERY JOURNEY
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span custom={1} variants={line} initial="hidden" animate="show" className="block text-[11.5vw] sm:text-7xl lg:text-[104px] xl:text-[118px]">
              ENDS <span className="font-light italic text-amber">when the</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span custom={2} variants={line} initial="hidden" animate="show" className="block text-[11.5vw] sm:text-7xl lg:text-[104px] xl:text-[118px]">
              GAME IS OVER<span className="text-amber">.</span>
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.9, ease: EASE }}
            className="space-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.26em] text-ivory/75"
          >
            <li><span className="mr-3 text-amber">/</span>Worlds I&apos;ve explored</li>
            <li><span className="mr-3 text-amber">/</span>Stories I&apos;ve lived</li>
            <li><span className="mr-3 text-amber">/</span>Characters I still remember</li>
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => navigate("collection")}
              className="group inline-flex items-center gap-3 bg-amber px-6 py-3.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors duration-300 hover:bg-ivory"
            >
              Enter the Archive
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigate("stories")}
              className="inline-flex items-center gap-3 border border-ivory/30 px-6 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-colors duration-300 hover:border-amber hover:text-amber"
            >
              Read the Stories
            </button>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 1 }}
          className="mt-12 flex items-center justify-between gap-6 border-t border-ivory/15 pt-5"
        >
          <button
            onClick={() => navigate("story", featured.slug)}
            className="group flex items-center gap-4 text-left"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-amber">Featured</span>
            <span className="font-display text-base italic text-ivory/85 transition-colors group-hover:text-amber md:text-lg">
              {featured.title}
            </span>
            <ArrowUpRight size={15} className="text-grey transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber" />
          </button>
          <span className="hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ivory/50 sm:flex">
            Scroll
            <motion.span
              animate={reduce ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={13} />
            </motion.span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Manifesto() {
  const facts = [
    ["08", "Titles archived"],
    ["07", "Stories written"],
    ["06", "Characters remembered"],
    ["01", "Journey ongoing"],
  ];
  const principles = [
    {
      n: "I",
      title: "Preserve the World",
      text: "Places that existed only on a screen were still places. They deserve a map, a name, and a page of their own.",
    },
    {
      n: "II",
      title: "Honour the Story",
      text: "Not scores. Not hours. What happened, who it happened to, and why it still matters at 1 A.M. years later.",
    },
    {
      n: "III",
      title: "Remember the People",
      text: "Characters are the friends of solitary hours. Some of them said things worth writing down. All of them are written down here.",
    },
  ];

  return (
    <section className="relative mx-auto w-full max-w-[1500px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Reveal>
            <Kicker>The Philosophy</Kicker>
            <p className="mt-7 font-display text-3xl font-light leading-[1.25] text-ivory sm:text-4xl lg:text-[44px]">
              Games end. Credits roll, saves are filed, worlds go quiet. But the
              journeys stay with us — <em className="text-amber">this archive is where they live now.</em>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-grey">
              SS AFTERPLAY is one player&apos;s museum of experienced games: every world
              explored, every story lived, every character met along the way — documented
              as stories rather than statistics. Wander it slowly.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-4">
          <Reveal delay={0.15}>
            <dl className="grid grid-cols-2 gap-px bg-line">
              {facts.map(([num, label]) => (
                <div key={label} className="flex flex-col bg-obsidian p-5">
                  <dt className="order-2 mt-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
                    {label}
                  </dt>
                  <dd className="order-1 font-display text-4xl font-light text-ivory">{num}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
              Counted in stories, not hours.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-20 grid gap-px border border-line bg-line md:grid-cols-3">
        {principles.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.1} className="bg-obsidian">
            <div className="group h-full p-7 transition-colors duration-500 hover:bg-charcoal md:p-9">
              <span className="font-display text-lg italic text-amber">{p.n}.</span>
              <h3 className="mt-4 font-display text-[22px] font-medium text-ivory">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-grey">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedStories() {
  const { navigate } = useNav();
  const { games } = useArchiveGames();
  const featured = games[0];
  const side = [games[1], games[2]];

  return (
    <section className="mx-auto w-full max-w-[1500px] px-5 py-10 md:px-10 md:py-16">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
          <div>
            <Kicker>From the Archive</Kicker>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-ivory md:text-6xl">
              Selected <span className="italic text-amber">Stories</span>
            </h2>
          </div>
          <button
            onClick={() => navigate("stories")}
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-grey transition-colors hover:text-amber"
          >
            All stories
            <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Featured */}
        <Reveal className="lg:col-span-7">
          <article
            className="group relative block h-full min-h-[420px] cursor-pointer overflow-hidden lg:min-h-[560px]"
            onClick={() => navigate("story", featured.slug)}
            tabIndex={0}
            role="link"
            aria-label={`Read the story of ${featured.title}`}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("story", featured.slug))}
          >
            <img
              src={featured.cover}
              alt={`${featured.title} key art`}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
              <span className="font-mono text-[10px] tracking-[0.3em] text-ivory/70">Nº {featured.index}</span>
              <StatusMark status={featured.status} />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-amber">
                {featured.genre} — {featured.year}
              </p>
              <h3 className="mt-3 max-w-lg font-display text-3xl font-medium leading-tight text-ivory md:text-[42px]">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-md font-display text-[15px] italic leading-relaxed text-ivory/70">
                “{featured.tagline}”
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.24em] text-ivory transition-colors group-hover:text-amber">
                Read the story <ArrowRight size={12} />
              </span>
            </div>
          </article>
        </Reveal>

        {/* Side stories */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {side.map((g, i) => (
            <Reveal key={g.slug} delay={0.1 + i * 0.1} className="flex-1">
              <article
                className="group grid h-full cursor-pointer grid-cols-5 overflow-hidden border border-line bg-charcoal transition-colors duration-500 hover:border-amber/40"
                onClick={() => navigate("story", g.slug)}
                tabIndex={0}
                role="link"
                aria-label={`Read the story of ${g.title}`}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("story", g.slug))}
              >
                <div className="relative col-span-2 overflow-hidden">
                  <img
                    src={g.cover}
                    alt={`${g.title} key art`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1400ms] group-hover:scale-[1.07]"
                  />
                </div>
                <div className="col-span-3 flex flex-col justify-between p-5 md:p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] tracking-[0.28em] text-faint">Nº {g.index}</span>
                      <RatingMark rating={g.rating} />
                    </div>
                    <h3 className="mt-3 font-display text-[22px] font-medium leading-tight text-ivory transition-colors group-hover:text-amber md:text-2xl">
                      {g.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 font-display text-sm italic leading-relaxed text-grey">
                      “{g.tagline}”
                    </p>
                  </div>
                  <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
                    {g.genre} — {g.year}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionStrip() {
  const { navigate } = useNav();
  const { games } = useArchiveGames();
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1500px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker>The Collection</Kicker>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-ivory md:text-5xl">
                Every world, <span className="italic text-amber">shelved</span>
              </h2>
            </div>
            <button
              onClick={() => navigate("collection")}
              className="group inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.24em] text-grey transition-colors hover:border-amber hover:text-ivory"
            >
              Browse all 08 titles
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 flex snap-x gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-10 lg:justify-center">
          {games.map((g) => (
            <button
              key={g.slug}
              onClick={() => navigate("story", g.slug)}
              className="group w-40 shrink-0 snap-start text-left md:w-48"
              aria-label={`${g.title} — open story`}
            >
              <span className="relative block aspect-[3/4] overflow-hidden bg-charcoal">
                <img
                  src={g.cover}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-[1.07]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent opacity-60 transition-opacity group-hover:opacity-30" aria-hidden />
                <span className="absolute bottom-3 left-3 font-mono text-[9px] tracking-[0.28em] text-ivory/80">
                  {g.index}
                </span>
              </span>
              <span className="mt-3 block font-display text-[15px] font-medium leading-tight text-ivory transition-colors group-hover:text-amber">
                {g.title}
              </span>
              <span className="mt-1 block font-mono text-[8.5px] uppercase tracking-[0.22em] text-faint">
                {g.genre}
              </span>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Fragments() {
  const { navigate } = useNav();
  const memories = useArchiveContent("memories", starterMemories);
  const characters = useArchiveContent("characters", starterCharacters);
  const journal = useArchiveContent("journal", starterJournal);
  const memory = memories[0];
  const character = characters[0];
  const entry = journal[0];

  const card =
    "group relative block cursor-pointer overflow-hidden text-left";
  return (
    <section className="mx-auto w-full max-w-[1500px] px-5 py-10 md:px-10 md:py-16">
      <Reveal>
        <Kicker>Fragments</Kicker>
        <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-ivory md:text-5xl">
          What remains <span className="italic text-amber">after play</span>
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Reveal>
          <article className={`${card} min-h-[380px]`} onClick={() => navigate("memories")} tabIndex={0} role="link" aria-label="Open Memories" onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("memories"))}>
            <img src={memory.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.05]" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/10" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">Memories</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ivory">{memory.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory/65">{memory.description}</p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className={`${card} min-h-[380px] md:-translate-y-4`} onClick={() => navigate("characters")} tabIndex={0} role="link" aria-label="Open Characters" onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("characters"))}>
            <img src={character.portrait} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1500ms] group-hover:scale-[1.05]" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/10" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">Characters</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ivory">{character.name}</h3>
              <p className="mt-2 line-clamp-2 font-display text-sm italic leading-relaxed text-ivory/65">
                “{character.quote}”
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.2}>
          <article className="group flex min-h-[380px] cursor-pointer flex-col justify-between border border-line bg-charcoal p-6 transition-colors duration-500 hover:border-amber/40" onClick={() => navigate("journal")} tabIndex={0} role="link" aria-label="Open Journal" onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("journal"))}>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">From the Journal</p>
              <p className="mt-6 font-mono text-[10px] tracking-[0.24em] text-faint">{entry.date}</p>
              <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-ivory transition-colors group-hover:text-amber">
                {entry.title}
              </h3>
              <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-grey">{entry.body[0]}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.24em] text-grey transition-colors group-hover:text-amber">
              Read the journal <ArrowRight size={12} />
            </span>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function Closing() {
  const { navigate } = useNav();
  return (
    <section className="relative overflow-hidden">
      <img
        src="https://images.pexels.com/photos/11564057/pexels-photo-11564057.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />
      <div className="absolute inset-0 bg-obsidian/78" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" aria-hidden />

      <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 py-28 text-center md:py-40">
        <Reveal>
          <Kicker align="center">The Philosophy of Afterplay</Kicker>
          <h2 className="mt-8 font-display text-5xl font-medium leading-[1.02] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-[84px]">
            THE GAME MAY END.
            <span className="mt-2 block font-light italic text-amber">The experience never does.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-[15px] leading-relaxed text-ivory/70">
            Eight worlds are shelved here so far. Each one left something behind — a person,
            a scene, a sentence. Enter the archive and leave with a few of them.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("collection")}
              className="group inline-flex items-center gap-3 bg-amber px-7 py-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors duration-300 hover:bg-ivory"
            >
              Enter the Collection
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigate("about")}
              className="inline-flex items-center gap-3 border border-ivory/30 px-7 py-4 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-amber hover:text-amber"
            >
              About the Archive
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <FeaturedStories />
      <CollectionStrip />
      <Fragments />
      <Closing />
    </>
  );
}
