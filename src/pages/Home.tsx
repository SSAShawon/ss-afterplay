import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useArchiveGames } from "../lib/archiveGames";
import { characters as starterCharacters, journal as starterJournal, memories as starterMemories } from "../data/archive";
import { useArchiveContent } from "../lib/useArchiveContent";
import { useNav } from "../lib/nav";
import { useSitePreferences } from "../lib/sitePreferences";
import ArchiveImage from "../components/ArchiveImage";
import { Kicker, RatingMark, Reveal, StatusMark } from "../components/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Soft count-up when a stat enters the viewport */
function StatNumber({ value }: { value: string }) {
  const target = Number(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const systemReduce = useReducedMotion();
  const { reduceMotion } = useSitePreferences();
  const [current, setCurrent] = useState(systemReduce || reduceMotion ? target : 0);

  useEffect(() => {
    if (!inView || Number.isNaN(target)) return;
    if (systemReduce || reduceMotion) { setCurrent(target); return; }
    let raf = 0;
    const start = performance.now();
    const duration = 950;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, systemReduce, reduceMotion]);

  return (
    <span ref={ref}>
      {Number.isNaN(target) ? value : String(current).padStart(value.length, "0")}
    </span>
  );
}

function Hero() {
  const { navigate } = useNav();
  const { games } = useArchiveGames();
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const featured = games[0];

  return (
    <section ref={ref} className="relative flex min-h-[92svh] flex-col overflow-hidden">
      <motion.div style={{ y: imgY }} className="absolute inset-0" aria-hidden>
        <motion.div
          initial={{ scale: reduce ? 1 : 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: EASE }}
          className="h-[112%] w-full"
        >
          <ArchiveImage src="/images/home-hero.jpg" alt="" loading="eager" fetchPriority="high" className="h-full w-full object-cover object-center animate-slow-breathe" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/35" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/35 to-transparent" aria-hidden />
      <div
        className="ambient-glow pointer-events-none absolute -left-1/4 top-1/4 h-[70%] w-[70%] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, rgba(227,170,107,0.12), transparent 65%)" }}
        aria-hidden
      />

      <motion.div
        style={{ opacity: fade }}
        className="shell relative z-10 flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          <Kicker>A Personal Gaming Archive — Vol. 01</Kicker>
        </motion.div>

        <h1 className="mt-6 max-w-5xl font-display text-[11vw] font-medium leading-[1.02] tracking-[-0.025em] text-ivory sm:text-6xl lg:text-[78px]">
          <motion.span
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="block"
          >
            Some journeys stay
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="block font-light italic text-amber"
          >
            after the credits roll.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          className="mt-6 max-w-xl text-[15px] leading-[1.85] text-ivory/75 md:text-base"
        >
          Worlds explored, stories lived, and characters remembered — kept as stories
          rather than statistics.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <button onClick={() => navigate("collection")} className="btn-primary">
            Enter the Archive <ArrowRight size={14} />
          </button>
          <button onClick={() => navigate("stories")} className="btn-outline border-ivory/30 backdrop-blur-sm">
            Read the Stories
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-5"
        >
          <button onClick={() => navigate("story", featured.slug)} className="group flex items-center gap-3 text-left">
            <span className="eyebrow">Featured</span>
            <span className="font-display text-[15px] italic text-ivory/85 transition-colors group-hover:text-amber">
              {featured.title}
            </span>
            <ArrowUpRight size={14} className="text-grey transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber" />
          </button>
          <span className="hidden items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/50 sm:flex">
            Scroll
            <motion.span
              animate={reduce ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={12} />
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
    <section className="shell py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <Reveal>
            <Kicker>The Philosophy</Kicker>
            <p className="mt-6 font-display text-3xl font-light leading-[1.3] text-ivory sm:text-4xl lg:text-[42px]">
              Games end. Credits roll, saves are filed, worlds go quiet. But the
              journeys stay with us — <em className="text-amber">this archive is where they live now.</em>
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-7 max-w-xl text-[15px] leading-[1.85] text-grey">
              SS AFTERPLAY is one player&apos;s museum of experienced games: every world
              explored, every story lived, every character met along the way — documented
              as stories rather than statistics. Wander it slowly.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-4">
          <Reveal delay={0.12}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
              {facts.map(([num, label]) => (
                <div key={label} className="flex flex-col bg-charcoal p-5">
                  <dt className="order-2 mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                    {label}
                  </dt>
                  <dd className="order-1 font-display text-4xl font-light text-ivory"><StatNumber value={num} /></dd>
                </div>
              ))}
            </dl>
            <p className="meta mt-4">Counted in stories, not hours.</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
        {principles.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.06} className="bg-charcoal">
            <div className="lift h-full p-7 md:p-8">
              <span className="font-mono text-[10px] tracking-[0.16em] text-amber">{p.n}.</span>
              <h3 className="mt-4 font-display text-[22px] font-medium text-ivory">{p.title}</h3>
              <p className="mt-3 text-sm leading-[1.8] text-grey">{p.text}</p>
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
    <section className="shell py-12 md:py-16">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-7">
          <div>
            <Kicker>From the Archive</Kicker>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.02em] text-ivory md:text-5xl">
              Selected <span className="font-light italic text-amber">Stories</span>
            </h2>
          </div>
          <button onClick={() => navigate("stories")} className="link-arrow">
            All stories <ArrowRight size={13} />
          </button>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <article
            className="group relative block h-full min-h-[440px] cursor-pointer overflow-hidden border border-line bg-charcoal lg:min-h-[540px]"
            onClick={() => navigate("story", featured.slug)}
            tabIndex={0}
            role="link"
            aria-label={`Read the story of ${featured.title}`}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("story", featured.slug))}
          >
            <img
              src={featured.cover}
              alt={`${featured.title} key art`}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <StatusMark status={featured.status} />
              <p className="meta mt-3 text-amber">{featured.genre} — {featured.year}</p>
              <h3 className="mt-2 max-w-lg font-display text-3xl font-medium leading-tight text-ivory md:text-[40px]">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-md font-display text-[15px] italic leading-relaxed text-ivory/75">
                “{featured.tagline}”
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory transition-colors group-hover:text-amber">
                Read the story <ArrowRight size={12} />
              </span>
            </div>
          </article>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-5">
          {side.map((g, i) => (
            <Reveal key={g.slug} delay={0.08 + i * 0.08} className="flex-1">
              <article
                className="lift group grid h-full cursor-pointer grid-cols-5 overflow-hidden border border-line bg-charcoal"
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
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="col-span-3 flex flex-col justify-between p-5 md:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="meta">{g.genre}</span>
                      <RatingMark rating={g.rating} />
                    </div>
                    <h3 className="mt-3 font-display text-[22px] font-medium leading-tight text-ivory transition-colors group-hover:text-amber md:text-2xl">
                      {g.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 font-display text-sm italic leading-relaxed text-grey">
                      “{g.tagline}”
                    </p>
                  </div>
                  <p className="meta mt-4">{g.year} · {g.platform}</p>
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
  const systemReduce = useReducedMotion();
  const { reduceMotion } = useSitePreferences();
  const reduce = systemReduce || reduceMotion;
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  /* Continuous, seamless single-row glide — pauses on hover/focus */
  useEffect(() => {
    const el = trackRef.current;
    if (!el || reduce || paused) return;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (!last) last = now;
      const dt = Math.min(now - last, 50);
      last = now;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        el.scrollLeft += dt * 0.032;
        if (el.scrollLeft >= half) el.scrollLeft -= half;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, paused, games.length]);

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    el.scrollBy({ left: dir * 200, behavior: reduce ? "instant" : "smooth" });
    window.setTimeout(() => {
      if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
      if (el.scrollLeft < 0 && half > 0) el.scrollLeft += half;
    }, reduce ? 0 : 420);
  };

  const shelf = [...games, ...games];

  return (
    <section className="py-14 md:py-20">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Kicker>The Collection</Kicker>
              <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.02em] text-ivory md:text-5xl">
                Every world, <span className="font-light italic text-amber">shelved</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              {!reduce && (
                <div className="hidden items-center gap-1 sm:flex" aria-label="Carousel controls">
                  <button type="button" onClick={() => nudge(-1)} aria-label="Scroll collection left" className="flex h-9 w-9 items-center justify-center border border-line text-grey transition-colors hover:border-amber hover:text-amber">
                    <ArrowLeft size={14} />
                  </button>
                  <button type="button" onClick={() => nudge(1)} aria-label="Scroll collection right" className="flex h-9 w-9 items-center justify-center border border-line text-grey transition-colors hover:border-amber hover:text-amber">
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
              <button onClick={() => navigate("collection")} className="btn-quiet">
                Browse all {String(games.length).padStart(2, "0")} titles
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.08}>
        <div
          ref={trackRef}
          className="no-scrollbar shelf-mask mt-9 flex overflow-x-auto py-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-label="The Collection carousel"
        >
          {shelf.map((g, i) => (
            <button
              key={`${g.slug}-${i}`}
              onClick={() => navigate("story", g.slug)}
              tabIndex={i < games.length ? 0 : -1}
              aria-hidden={i >= games.length || undefined}
              aria-label={`${g.title} — open story`}
              className="group mx-2 w-[150px] shrink-0 text-left sm:w-[168px] md:w-[178px]"
            >
              <span className="lift relative block aspect-[3/4] overflow-hidden border border-line bg-charcoal">
                <img
                  src={g.cover}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <span className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-obsidian/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
                <span className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-[0.14em] text-ivory/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {g.index}
                </span>
              </span>
              <span className="mt-3 block truncate font-display text-[15px] font-medium leading-tight text-ivory transition-colors duration-300 group-hover:text-amber">
                {g.title}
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

  return (
    <section className="shell py-12 md:py-16">
      <Reveal>
        <Kicker>Fragments</Kicker>
        <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.02em] text-ivory md:text-5xl">
          What remains <span className="font-light italic text-amber">after play</span>
        </h2>
      </Reveal>

      <div className="mt-9 grid gap-6 md:grid-cols-3">
        <Reveal>
          <article className="lift group relative flex h-full min-h-[370px] cursor-pointer flex-col justify-end overflow-hidden border border-line bg-charcoal" onClick={() => navigate("memories")} tabIndex={0} role="link" aria-label="Open Memories" onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("memories"))}>
            <img src={memory.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent" aria-hidden />
            <div className="relative p-6">
              <p className="eyebrow">Memories</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ivory">{memory.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory/70">{memory.description}</p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.07}>
          <article className="lift group relative flex h-full min-h-[370px] cursor-pointer flex-col justify-end overflow-hidden border border-line bg-charcoal" onClick={() => navigate("characters")} tabIndex={0} role="link" aria-label="Open Characters" onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("characters"))}>
            <img src={character.portrait} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent" aria-hidden />
            <div className="relative p-6">
              <p className="eyebrow">Characters</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-ivory">{character.name}</h3>
              <p className="mt-2 line-clamp-2 font-display text-sm italic leading-relaxed text-ivory/70">
                “{character.quote}”
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.14}>
          <article className="lift group flex h-full min-h-[370px] cursor-pointer flex-col justify-between border border-line bg-charcoal p-6" onClick={() => navigate("journal")} tabIndex={0} role="link" aria-label="Open Journal" onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("journal"))}>
            <div>
              <p className="eyebrow">From the Journal</p>
              <p className="meta mt-6">{entry.date}</p>
              <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-ivory transition-colors group-hover:text-amber">
                {entry.title}
              </h3>
              <p className="mt-3 line-clamp-4 text-sm leading-[1.8] text-grey">{entry.body[0]}</p>
            </div>
            <span className="link-arrow mt-6">Read the journal <ArrowRight size={12} /></span>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function Closing() {
  const { navigate } = useNav();
  return (
    <section className="relative overflow-hidden border-t border-line">
      <img
        src="/images/hero.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />
      <div className="absolute inset-0 bg-obsidian/82" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" aria-hidden />
      <div className="ambient-glow pointer-events-none absolute left-[15%] top-1/3 h-[60%] w-[70%] rounded-full blur-[90px]" style={{ background: "radial-gradient(circle, rgba(227,170,107,0.11), transparent 65%)" }} aria-hidden />

      <div className="shell relative flex flex-col items-center py-24 text-center md:py-32">
        <Reveal>
          <Kicker align="center">The Philosophy of Afterplay</Kicker>
          <h2 className="mt-7 max-w-3xl font-display text-4xl font-medium leading-[1.12] tracking-[-0.02em] text-ivory sm:text-5xl md:text-6xl">
            The game may end.
            <span className="mt-2 block font-light italic text-amber">The experience never does.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-[15px] leading-[1.85] text-ivory/70">
            Eight worlds are shelved here so far. Each one left something behind — a person,
            a scene, a sentence. Enter the archive and leave with a few of them.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <button onClick={() => navigate("collection")} className="btn-primary">
              Enter the Collection <ArrowRight size={14} />
            </button>
            <button onClick={() => navigate("about")} className="btn-outline border-ivory/25">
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
