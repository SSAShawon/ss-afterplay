import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  EyeOff,
  Feather,
  Quote,
  Hourglass,
} from "lucide-react";
import { type Atmosphere, type Game } from "../data/games";
import { useArchiveGames } from "../lib/archiveGames";
import { useNav } from "../lib/nav";
import { useSitePreferences } from "../lib/sitePreferences";
import { readReadingProgress, saveReadingProgress } from "../lib/readingProgress";
import ArchiveImage from "../components/ArchiveImage";
import { Kicker, RatingMark, Reveal, StatusMark } from "../components/ui";

/* ---------- Genre atmospheres: same archive, different weather ---------- */
interface AtmoSpec {
  page: string;
  heroTitle: string;
  chapterTitle: string;
  body: string;
  width: string;
  img: string;
  sectionPad: string;
}

const ATMO: Record<Atmosphere, AtmoSpec> = {
  "open-world": {
    page: "bg-obsidian",
    heroTitle: "uppercase font-medium tracking-tight",
    chapterTitle: "font-display text-4xl md:text-6xl font-medium uppercase tracking-tight text-ivory",
    body: "text-[16.5px] leading-[1.85] text-ivory/80",
    width: "max-w-3xl",
    img: "aspect-[16/10] md:aspect-[21/9]",
    sectionPad: "py-14 md:py-24",
  },
  horror: {
    page: "bg-abyss",
    heroTitle: "font-medium tracking-[0.01em]",
    chapterTitle: "font-display text-3xl md:text-5xl font-normal text-ivory",
    body: "text-[15.5px] leading-[2.05] tracking-[0.01em] text-ivory/70",
    width: "max-w-2xl",
    img: "aspect-[16/10] grayscale-[45%] contrast-[1.06]",
    sectionPad: "py-16 md:py-28",
  },
  emotional: {
    page: "bg-obsidian",
    heroTitle: "font-light",
    chapterTitle: "font-display text-4xl md:text-[52px] font-light italic leading-[1.05] text-ivory",
    body: "text-[17.5px] leading-[1.95] text-ivory/85",
    width: "max-w-2xl",
    img: "aspect-[16/10]",
    sectionPad: "py-16 md:py-28",
  },
  racing: {
    page: "bg-obsidian",
    heroTitle: "italic font-semibold uppercase tracking-tight",
    chapterTitle: "font-display text-4xl md:text-6xl font-semibold italic tracking-tight text-ivory",
    body: "text-[16.5px] leading-[1.8] text-ivory/80",
    width: "max-w-3xl",
    img: "aspect-[16/9] [clip-path:polygon(0_0,100%_4%,100%_100%,0_96%)]",
    sectionPad: "py-12 md:py-20",
  },
  "sci-fi": {
    page: "bg-obsidian",
    heroTitle: "uppercase font-medium tracking-[0.03em]",
    chapterTitle: "font-display text-3xl md:text-5xl font-medium uppercase tracking-[0.03em] text-ivory",
    body: "text-[16px] leading-[1.9] text-ivory/80",
    width: "max-w-3xl",
    img: "aspect-[16/10] md:aspect-[21/9]",
    sectionPad: "py-14 md:py-24",
  },
  action: {
    page: "bg-obsidian",
    heroTitle: "uppercase font-semibold tracking-tight",
    chapterTitle: "font-display text-5xl md:text-7xl font-semibold uppercase leading-[0.95] tracking-tight text-ivory",
    body: "text-[16.5px] leading-[1.8] text-ivory/80",
    width: "max-w-3xl",
    img: "aspect-[16/9]",
    sectionPad: "py-12 md:py-20",
  },
  mystery: {
    page: "bg-[#08090c]",
    heroTitle: "font-light tracking-[0.01em]",
    chapterTitle: "font-display text-4xl md:text-5xl font-light text-ivory",
    body: "text-[16px] leading-[1.95] text-ivory/75",
    width: "max-w-2xl",
    img: "aspect-[16/10] saturate-[0.7]",
    sectionPad: "py-16 md:py-24",
  },
  unstarted: {
    page: "bg-obsidian",
    heroTitle: "font-light italic",
    chapterTitle: "font-display text-4xl font-light italic text-ivory",
    body: "text-[16.5px] leading-[1.9] text-ivory/75",
    width: "max-w-2xl",
    img: "aspect-[16/10]",
    sectionPad: "py-14 md:py-20",
  },
};

/* ---------------- Chapter shell with sticky index rail ---------------- */
function Chapter({
  no,
  label,
  title,
  atmo,
  children,
}: {
  no: string;
  label: string;
  title: string;
  atmo: AtmoSpec;
  children: ReactNode;
}) {
  return (
    <section id={`chapter-${no}`} className={`scroll-mt-24 border-t border-line/70 ${atmo.sectionPad}`}>
      <div className="mx-auto grid w-full max-w-[1500px] gap-8 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="text-outline font-display text-7xl font-semibold leading-none md:text-8xl" aria-hidden>
                {no}
              </span>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.32em] text-amber">
                Chapter {no} — {label}
              </p>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-9">
          <Reveal>
            <h2 className={atmo.chapterTitle}>{title}</h2>
          </Reveal>
          <div className={`mt-8 ${atmo.width}`}>{children}</div>
        </div>
      </div>
    </section>
  );
}

function Paragraphs({ body, atmo }: { body: string[]; atmo: AtmoSpec }) {
  return (
    <>
      {body.map((p, i) => (
        <Reveal key={i} delay={i * 0.05}>
          <p className={`${atmo.body} ${i > 0 ? "mt-6" : ""}`}>{p}</p>
        </Reveal>
      ))}
    </>
  );
}

function ChapterImage({ src, caption, atmo }: { src: string; caption?: string; atmo: AtmoSpec }) {
  return (
    <Reveal className="mt-12 lg:-ml-[8%] lg:w-[116%]">
      <figure>
        <div className={`relative overflow-hidden ${atmo.img.includes("clip-path") ? "" : ""}`}>
          <ArchiveImage src={src} alt={caption ?? ""} className={`w-full object-cover ${atmo.img}`} />
        </div>
        {caption && (
          <figcaption className="mt-3 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
            <span className="h-px w-6 bg-amber/60" aria-hidden />
            {caption}
          </figcaption>
        )}
      </figure>
    </Reveal>
  );
}

function PullQuote({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <blockquote className="mx-auto max-w-3xl px-2 py-6 text-center">
        <Quote size={20} className="mx-auto rotate-180 text-amber" aria-hidden />
        <p className="mt-5 font-display text-[26px] font-light italic leading-[1.3] text-ivory md:text-[36px]">
          {children}
        </p>
      </blockquote>
    </Reveal>
  );
}

/* ---------------- Spoiler gate ---------------- */
function SpoilerGate({ game, onReveal }: { game: Game; onReveal: () => void }) {
  const { navigate } = useNav();
  return (
    <section id="chapter-03" className="scroll-mt-24 border-t border-line/70">
      <div className="mx-auto w-full max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="relative overflow-hidden border border-dashed border-amber/40 bg-charcoal/50 px-6 py-12 text-center md:py-16">
            <span className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[180px] font-semibold italic leading-none text-ivory/[0.04]" aria-hidden>
              !
            </span>
            <span className="mx-auto flex h-14 w-14 items-center justify-center border border-amber/50 text-amber">
              <EyeOff size={20} strokeWidth={1.5} />
            </span>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.32em] text-amber">
              Spoiler Warning
            </p>
            <h3 className="mx-auto mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-ivory md:text-4xl">
              The story of <span className="italic text-amber">{game.title}</span> continues
              past this point
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-grey">
              Chapters 03, 05 and 06 discuss major plot events, unforgettable moments and the
              ending. Chapters 01, 02 and 04 — and My Perspective — are always spoiler-free.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                onClick={onReveal}
                className="group inline-flex items-center gap-3 bg-amber px-6 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
              >
                <Eye size={14} />
                I accept — reveal the story
              </button>
              <button
                onClick={() => navigate("collection")}
                className="inline-flex items-center gap-3 border border-ivory/25 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory transition-colors hover:border-amber hover:text-amber"
              >
                Return to the Collection
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Hero ---------------- */
function StoryHero({ game, atmo }: { game: Game; atmo: AtmoSpec }) {
  const { navigate } = useNav();
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  return (
    <section ref={ref} className="relative flex min-h-[94svh] flex-col overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0" aria-hidden>
        <ArchiveImage src={game.wide} alt={`${game.title} landscape artwork`} fetchPriority="high" loading="eager" className="h-[115%] w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/50" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-transparent" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-end px-5 pb-12 pt-32 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              onClick={() => navigate("stories")}
              className="group inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.26em] text-ivory/60 transition-colors hover:text-amber"
            >
              <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" />
              All Stories
            </button>
            <span className="hidden h-3 w-px bg-ivory/25 sm:block" aria-hidden />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-ivory/60">
              Story Nº {game.index} — {game.genre}
            </span>
          </div>

          <h1
            className={`mt-6 max-w-5xl font-display text-[13vw] leading-[0.95] text-ivory sm:text-7xl lg:text-[96px] ${atmo.heroTitle}`}
          >
            {game.title}
          </h1>
          <p className="mt-5 max-w-xl font-display text-lg italic leading-relaxed text-ivory/80 md:text-[22px]">
            “{game.tagline}”
          </p>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-ivory/15 pt-6">
            {[
              ["Released", String(game.year)],
              ["Platform", game.platform],
              ["Filed As", game.mood],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-ivory/45">{k}</dt>
                <dd className="mt-1.5 text-sm font-medium text-ivory">{v}</dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-ivory/45">Status</dt>
              <dd className="mt-1.5">
                <StatusMark status={game.status} />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-ivory/45">
                Personal Score
              </dt>
              <dd className="mt-1">
                <RatingMark rating={game.rating} />
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Unstarted (Want to Play) story page ---------------- */
function UnstartedStory({ game }: { game: Game }) {
  const { navigate } = useNav();
  const atmo = ATMO.unstarted;
  return (
    <div className={atmo.page}>
      <section className="relative overflow-hidden">
        <ArchiveImage src={game.wide} alt={`${game.title} landscape artwork`} loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-obsidian/72" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian" aria-hidden />
        <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-20 pt-36 md:px-10 md:pt-44">
          <Reveal>
            <Kicker>Story Nº {game.index} — Not Yet Begun</Kicker>
            <h1 className="mt-6 max-w-4xl font-display text-6xl font-light italic leading-[0.98] text-ivory sm:text-7xl lg:text-[92px]">
              {game.title}
            </h1>
            <p className="mt-5 max-w-xl font-display text-xl italic text-ivory/75">
              “{game.tagline}”
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[9.5px] uppercase tracking-[0.24em] text-ivory/55">
              <span>{game.genre}</span>
              <span>{game.year}</span>
              <span>{game.platform}</span>
              <StatusMark status={game.status} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1100px] px-5 pb-28 md:px-10">
        <Reveal>
          <div
            className="border border-dashed border-line px-6 py-10 md:px-12 md:py-14"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0, transparent 35px, rgba(234,230,222,0.045) 35px, rgba(234,230,222,0.045) 36px)",
            }}
          >
            <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.28em] text-amber">
              <Hourglass size={13} /> Awaiting departure
            </span>
            <div className="mt-8 max-w-2xl space-y-6">
              {[...game.beginning.body, ...game.world.body].map((p, i) => (
                <p key={i} className="text-[16.5px] leading-[1.9] text-ivory/75">
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-12 font-display text-2xl font-light italic text-ivory md:text-3xl">
              “{game.perspective.quote}”
            </p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.26em] text-faint">
              — This page will be written after the journey
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => navigate("collection")}
              className="group inline-flex items-center gap-3 bg-amber px-6 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
              Back to the Collection
            </button>
            <button
              onClick={() => navigate("stories")}
              className="inline-flex items-center gap-3 border border-ivory/25 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory transition-colors hover:border-amber hover:text-amber"
            >
              Read a finished story
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

/* ---------------- Main story page ---------------- */
export default function StoryPage({ slug }: { slug?: string }) {
  const { navigate } = useNav();
  const { games } = useArchiveGames();
  const storyGames = games.filter((entry) => entry.status !== "Want to Play");
  const [revealed, setRevealed] = useState(false);
  const { scrollYProgress } = useScroll();
  const game = games.find((entry) => entry.slug === slug);
  const [savedProgress] = useState(() => slug ? readReadingProgress(slug) : 0);
  const [resumeDismissed, setResumeDismissed] = useState(false);
  const [activeChapter, setActiveChapter] = useState("01");
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;

  useEffect(() => {
    if (!slug || !game || game.atmosphere === "unstarted") return;
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const range = document.documentElement.scrollHeight - window.innerHeight;
        if (range > 0) saveReadingProgress(slug, window.scrollY / range);
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [slug, game]);

  useEffect(() => {
    if (!game || game.atmosphere === "unstarted") return;
    const chapters = ["01", "02", "03", ...(game.characters.length ? ["04"] : []), ...(revealed && game.moments.length ? ["05"] : []), ...(revealed ? ["06"] : []), "07"];
    const nodes = chapters.map((chapter) => document.getElementById(`chapter-${chapter}`)).filter((node): node is HTMLElement => node instanceof HTMLElement);
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
      if (visible[0]) setActiveChapter(visible[0].target.id.replace("chapter-", ""));
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [game, revealed]);

  if (!game) {
    return (
      <main className="mx-auto flex min-h-[70vh] w-full max-w-[900px] flex-col items-center justify-center px-5 pt-32 text-center">
        <Feather size={28} strokeWidth={1.25} className="text-amber" />
        <h1 className="mt-6 font-display text-4xl text-ivory">This page is missing from the archive</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-grey">
          The story you are looking for has not been filed — or has been shelved under a
          different name.
        </p>
        <button
          onClick={() => navigate("collection")}
          className="mt-8 bg-amber px-6 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
        >
          Return to the Collection
        </button>
      </main>
    );
  }

  if (game.atmosphere === "unstarted") {
    return <UnstartedStory game={game} />;
  }

  const atmo = ATMO[game.atmosphere];
  const idx = storyGames.findIndex((g) => g.slug === game.slug);
  const next = storyGames[(idx + 1) % storyGames.length];
  const previous = storyGames[(idx - 1 + storyGames.length) % storyGames.length];

  return (
    <div className={atmo.page}>
      {/* Reading progress */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-amber"
        style={{ scaleX: scrollYProgress }}
        aria-hidden
      />
      {savedProgress > 0.06 && !resumeDismissed && (
        <button type="button" onClick={() => {
          setResumeDismissed(true);
          const range = document.documentElement.scrollHeight - window.innerHeight;
          window.scrollTo({ top: Math.max(0, range * savedProgress), behavior: reduce ? "instant" : "smooth" });
        }} className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 border border-amber/50 bg-obsidian/95 px-4 py-3 text-left shadow-xl backdrop-blur-md transition-colors hover:border-amber sm:bottom-7 sm:right-8" aria-label={`Continue reading from ${Math.round(savedProgress * 100)} percent`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber/30 text-[10px] font-mono text-amber">{Math.round(savedProgress * 100)}%</span>
          <span><span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-faint">Pick up where you left off</span><span className="mt-1 block font-display text-sm text-ivory">Continue this story</span></span>
        </button>
      )}

      <StoryHero game={game} atmo={atmo} />

      <nav aria-label="Story chapters" className="sticky top-[68px] z-30 border-y border-line bg-obsidian/90 backdrop-blur-md md:top-[76px]">
        <div className="mx-auto flex max-w-[1500px] gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden">
          {[
            ["01", "Beginning"], ["02", "World"], ["03", revealed ? "Story" : "Spoilers"],
            ...(game.characters.length ? [["04", "Characters"]] : []),
            ...(revealed && game.moments.length ? [["05", "Moments"]] : []),
            ...(revealed ? [["06", "Ending"]] : []), ["07", "Perspective"],
          ].map(([number, label]) => (
            <a key={number} href={`#chapter-${number}`} aria-current={activeChapter === number ? "location" : undefined} className={`shrink-0 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.17em] transition-colors hover:bg-amber/10 hover:text-amber focus-visible:outline focus-visible:outline-1 focus-visible:outline-amber sm:text-[9px] ${activeChapter === number ? "text-amber" : "text-grey"}`}>
              <span className="mr-1.5 text-amber/70">{number}</span>{label}
            </a>
          ))}
        </div>
      </nav>

      {/* 01 — The Beginning */}
      <Chapter no="01" label="The Beginning" title={game.beginning.title} atmo={atmo}>
        <Paragraphs body={game.beginning.body} atmo={atmo} />
      </Chapter>

      {/* 02 — Entering the World */}
      <Chapter no="02" label="Entering the World" title={game.world.title} atmo={atmo}>
        <Paragraphs body={game.world.body} atmo={atmo} />
        {game.world.image && (
          <ChapterImage src={game.world.image} caption={game.world.imageCaption} atmo={atmo} />
        )}
      </Chapter>

      {/* Spoiler gate / 03 — The Story */}
      {!revealed ? (
        <SpoilerGate game={game} onReveal={() => setRevealed(true)} />
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <Chapter no="03" label="The Story" title={game.story.title} atmo={atmo}>
            <Paragraphs body={game.story.body} atmo={atmo} />
          </Chapter>
          {game.story.quote && (
            <div className="border-t border-line/70">
              <div className="mx-auto w-full max-w-[1500px] px-5 py-8 md:px-10">
                <PullQuote>{game.story.quote}</PullQuote>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* 04 — The Characters */}
      {game.characters.length > 0 && (
        <Chapter no="04" label="The Characters" title="People Worth Remembering" atmo={atmo}>
          <div>
            {game.characters.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <div className="border-t border-line/70 py-6 first:border-t-0 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium text-ivory">{c.name}</h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-amber">
                      {c.role}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-grey">{c.note}</p>
                </div>
              </Reveal>
            ))}
            <button
              onClick={() => navigate("characters")}
              className="group mt-4 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.24em] text-grey transition-colors hover:text-amber"
            >
              Meet them in the Character Archive
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </Chapter>
      )}

      {/* 05 — Unforgettable Moments (behind the gate) */}
      {revealed && game.moments.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <Chapter no="05" label="Unforgettable Moments" title="Scenes That Stayed" atmo={atmo}>
            <ol>
              {game.moments.map((m, i) => (
                <Reveal key={m.title} delay={i * 0.04}>
                  <li className="grid gap-4 border-t border-line/70 py-7 first:border-t-0 first:pt-0 md:grid-cols-[52px_1fr] lg:grid-cols-[52px_1fr_260px]">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-amber">
                      M.{String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[22px] font-medium leading-tight text-ivory">
                        {m.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-grey">{m.text}</p>
                    </div>
                    {m.image && (
                      <div className="overflow-hidden md:col-start-2 lg:col-start-3">
                        <img
                          src={m.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.05]"
                        />
                      </div>
                    )}
                  </li>
                </Reveal>
              ))}
            </ol>
          </Chapter>
        </motion.div>
      )}

      {/* 06 — The Ending (behind the gate) */}
      {revealed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <Chapter no="06" label="The Ending" title={game.ending.title} atmo={atmo}>
            <Paragraphs body={game.ending.body} atmo={atmo} />
          </Chapter>
        </motion.div>
      )}

      {/* 07 — My Perspective */}
      <section id="chapter-07" className="scroll-mt-24 border-t border-line/70">
        <div className="mx-auto w-full max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="border border-line bg-charcoal/70 p-7 md:p-12">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-amber">
                  Chapter 07 — My Perspective
                </p>
                <Feather size={16} className="text-faint" aria-hidden />
              </div>
              <div className="mt-8 grid gap-10 lg:grid-cols-2">
                <p className="font-display text-3xl font-light italic leading-[1.25] text-ivory md:text-[38px]">
                  “{game.perspective.quote}”
                </p>
                <div>
                  {game.perspective.body.map((p, i) => (
                    <p key={i} className={`text-[15.5px] leading-[1.85] text-ivory/75 ${i > 0 ? "mt-5" : ""}`}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
                <div>
                  <dt className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-faint">Personal Score</dt>
                  <dd className="mt-2">
                    <RatingMark rating={game.rating} size="lg" />
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-faint">Status</dt>
                  <dd className="mt-3">
                    <StatusMark status={game.status} />
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-faint">Mood</dt>
                  <dd className="mt-3 font-display text-[15px] italic text-ivory/85">{game.mood}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-faint">Filed</dt>
                  <dd className="mt-3 font-display text-[15px] italic text-ivory/85">
                    Story Nº {game.index} — {game.year}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1500px] justify-start px-5 py-7 md:px-10">
        <button onClick={() => navigate("story", previous.slug)} className="group inline-flex items-center gap-3 border border-line px-4 py-3 text-left transition-colors hover:border-amber/50" aria-label={`Previous story: ${previous.title}`}>
          <ArrowLeft size={14} className="text-amber transition-transform group-hover:-translate-x-1" />
          <span><span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-faint">Previous story</span><span className="mt-1 block font-display text-sm text-ivory group-hover:text-amber">{previous.title}</span></span>
        </button>
      </div>

      {/* Next story */}
      <section
        className="group relative cursor-pointer overflow-hidden border-t border-line"
        onClick={() => navigate("story", next.slug)}
        tabIndex={0}
        role="link"
        aria-label={`Next story: ${next.title}`}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), navigate("story", next.slug))}
      >
        <img
          src={next.cover}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top opacity-40 transition-all duration-[1400ms] group-hover:scale-[1.04] group-hover:opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/60 to-transparent" aria-hidden />
        <div className="relative mx-auto flex w-full max-w-[1500px] flex-col px-5 py-20 md:px-10 md:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-amber">
            Next Story — Nº {next.index}
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.02] text-ivory transition-colors group-hover:text-amber sm:text-5xl md:text-7xl">
            {next.title}
          </h2>
          <p className="mt-4 max-w-md font-display text-base italic text-ivory/65">
            “{next.tagline}”
          </p>
          <span className="mt-8 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ivory">
            Continue the archive
            <span className="flex h-10 w-10 items-center justify-center border border-ivory/30 transition-all duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-obsidian">
              <ArrowUpRight size={16} />
            </span>
          </span>
        </div>
      </section>
    </div>
  );
}
