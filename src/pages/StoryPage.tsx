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

/* ---------------- A single editorial template, with a subtle per-genre tint ---------------- */
const TINT: Record<Atmosphere, string> = {
  "open-world": "rgba(227, 170, 107, 0.14)",
  horror: "rgba(130, 140, 152, 0.13)",
  emotional: "rgba(222, 158, 138, 0.13)",
  racing: "rgba(227, 170, 107, 0.16)",
  "sci-fi": "rgba(124, 168, 184, 0.14)",
  action: "rgba(214, 132, 96, 0.14)",
  mystery: "rgba(150, 152, 182, 0.13)",
  unstarted: "rgba(227, 170, 107, 0.10)",
};

/* ---------------- Chapter shell ---------------- */
function Chapter({
  no,
  label,
  title,
  children,
}: {
  no: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={`chapter-${no}`} className="scroll-mt-28 border-t border-line py-14 md:py-20">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">{no} — {label}</span>
          </div>
        </div>
        <div className="lg:col-span-9">
          <Reveal>
            <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-ivory md:text-5xl">
              {title}
            </h2>
          </Reveal>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </section>
  );
}

function Paragraphs({ body }: { body: string[] }) {
  return (
    <>
      {body.map((p, i) => (
        <Reveal key={i} delay={Math.min(i * 0.04, 0.12)}>
          <p className={`chapter-body ${i > 0 ? "mt-6" : ""}`}>{p}</p>
        </Reveal>
      ))}
    </>
  );
}

function ChapterImage({ src, caption }: { src: string; caption?: string }) {
  return (
    <Reveal className="mt-10">
      <figure>
        <div className="overflow-hidden border border-line">
          <ArchiveImage src={src} alt={caption ?? ""} className="aspect-[16/10] w-full object-cover" />
        </div>
        {caption && <figcaption className="meta mt-3">{caption}</figcaption>}
      </figure>
    </Reveal>
  );
}

function PullQuote({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <blockquote className="mx-auto max-w-2xl py-6 text-center">
        <Quote size={18} className="mx-auto rotate-180 text-amber" aria-hidden />
        <p className="mt-4 font-display text-[26px] font-light italic leading-[1.35] text-ivory md:text-[34px]">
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
    <section id="chapter-03" className="scroll-mt-28 border-t border-line py-14 md:py-20">
      <div className="shell">
        <Reveal>
          <div className="mx-auto max-w-2xl border border-line bg-charcoal px-6 py-12 text-center md:px-12 md:py-16">
            <span className="mx-auto flex h-12 w-12 items-center justify-center border border-amber/50 text-amber">
              <EyeOff size={18} strokeWidth={1.6} />
            </span>
            <p className="eyebrow mt-6">Spoiler Warning</p>
            <h3 className="mx-auto mt-4 font-display text-3xl font-medium leading-tight text-ivory md:text-4xl">
              The story of <span className="italic text-amber">{game.title}</span> continues
              past this point
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.8] text-grey">
              Chapters 03, 05 and 06 discuss major plot events, unforgettable moments and the
              ending. Chapters 01, 02 and 04 — and My Perspective — are always spoiler-free.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={onReveal} className="btn-primary">
                <Eye size={14} /> Reveal the story
              </button>
              <button onClick={() => navigate("collection")} className="btn-outline">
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
function StoryHero({ game, tint }: { game: Game; tint: string }) {
  const { navigate } = useNav();
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);

  return (
    <section ref={ref} className="relative flex min-h-[88svh] flex-col overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0" aria-hidden>
        <ArchiveImage src={game.wide} alt={`${game.title} landscape artwork`} fetchPriority="high" loading="eager" className="h-[114%] w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/35" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/30 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse 60% 50% at 70% 30%, ${tint}, transparent 70%)` }} aria-hidden />

      <div className="shell relative z-10 flex flex-1 flex-col justify-end pb-12 pt-32">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              onClick={() => navigate("stories")}
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/65 transition-colors hover:text-amber"
            >
              <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" />
              All Stories
            </button>
            <span className="hidden h-3 w-px bg-ivory/25 sm:block" aria-hidden />
            <span className="meta">Story Nº {game.index} — {game.genre}</span>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-[11vw] font-medium leading-[1.02] tracking-[-0.025em] text-ivory sm:text-6xl lg:text-[76px]">
            {game.title}
          </h1>
          <p className="mt-5 max-w-xl font-display text-lg font-light italic leading-relaxed text-ivory/80 md:text-xl">
            “{game.tagline}”
          </p>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-ivory/15 pt-6">
            {[
              ["Released", String(game.year)],
              ["Platform", game.platform],
              ["Filed As", game.mood],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="meta">{k}</dt>
                <dd className="mt-1.5 text-sm font-medium text-ivory">{v}</dd>
              </div>
            ))}
            <div>
              <dt className="meta">Status</dt>
              <dd className="mt-2"><StatusMark status={game.status} /></dd>
            </div>
            <div>
              <dt className="meta">Personal Score</dt>
              <dd className="mt-0.5"><RatingMark rating={game.rating} /></dd>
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
  return (
    <div>
      <section className="relative overflow-hidden">
        <ArchiveImage src={game.wide} alt={`${game.title} landscape artwork`} loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-obsidian/78" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-transparent to-obsidian" aria-hidden />
        <div className="shell relative pb-20 pt-36 md:pt-44">
          <Reveal>
            <Kicker>Story Nº {game.index} — Not Yet Begun</Kicker>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
              {game.title}
            </h1>
            <p className="mt-5 max-w-xl font-display text-xl font-light italic text-ivory/80">
              “{game.tagline}”
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.14em] text-grey">
              <span>{game.genre}</span>
              <span>{game.year}</span>
              <span>{game.platform}</span>
              <StatusMark status={game.status} />
            </div>
          </Reveal>
        </div>
      </section>

      <div className="shell max-w-[960px] pb-28">
        <Reveal>
          <div className="border border-line bg-charcoal px-6 py-10 md:px-12 md:py-14">
            <span className="inline-flex items-center gap-2 eyebrow">
              <Hourglass size={13} /> Awaiting departure
            </span>
            <div className="mt-8 max-w-2xl space-y-6">
              {[...game.beginning.body, ...game.world.body].map((p, i) => (
                <p key={i} className="chapter-body">{p}</p>
              ))}
            </div>
            <p className="mt-12 font-display text-2xl font-light italic text-ivory md:text-3xl">
              “{game.perspective.quote}”
            </p>
            <p className="meta mt-3">— This page will be written after the journey</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => navigate("collection")} className="btn-primary">
              <ArrowLeft size={14} /> Back to the Collection
            </button>
            <button onClick={() => navigate("stories")} className="btn-outline">
              Read a finished story
            </button>
          </div>
        </Reveal>
      </div>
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
      <div className="shell flex min-h-[70vh] flex-col items-center justify-center pt-20 text-center">
        <Feather size={26} strokeWidth={1.4} className="text-amber" />
        <h1 className="mt-6 font-display text-4xl font-medium text-ivory">This page is missing from the archive</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-grey">
          The story you are looking for has not been filed — or has been shelved under a
          different name.
        </p>
        <button onClick={() => navigate("collection")} className="btn-primary mt-8">
          Return to the Collection
        </button>
      </div>
    );
  }

  if (game.atmosphere === "unstarted") {
    return <UnstartedStory game={game} />;
  }

  const idx = storyGames.findIndex((g) => g.slug === game.slug);
  const next = storyGames[(idx + 1) % storyGames.length];
  const previous = storyGames[(idx - 1 + storyGames.length) % storyGames.length];

  return (
    <div>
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
        }} className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 border border-amber/50 bg-panel px-4 py-3 text-left shadow-xl transition-colors hover:border-amber sm:bottom-7 sm:right-8" aria-label={`Continue reading from ${Math.round(savedProgress * 100)} percent`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber/30 text-[10px] font-mono text-amber">{Math.round(savedProgress * 100)}%</span>
          <span><span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-faint">Pick up where you left off</span><span className="mt-0.5 block font-display text-sm text-ivory">Continue this story</span></span>
        </button>
      )}

      <StoryHero game={game} tint={TINT[game.atmosphere]} />

      <nav aria-label="Story chapters" className="sticky top-[68px] z-30 border-y border-line bg-obsidian/90 backdrop-blur-xl md:top-[76px]">
        <div className="shell flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            ["01", "Beginning"], ["02", "World"], ["03", revealed ? "Story" : "Spoilers"],
            ...(game.characters.length ? [["04", "Characters"]] : []),
            ...(revealed && game.moments.length ? [["05", "Moments"]] : []),
            ...(revealed ? [["06", "Ending"]] : []), ["07", "Perspective"],
          ].map(([number, label]) => (
            <a key={number} href={`#chapter-${number}`} aria-current={activeChapter === number ? "location" : undefined} className={`shrink-0 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:text-amber ${activeChapter === number ? "text-amber" : "text-grey"}`}>
              <span className="mr-2 text-faint">{number}</span>{label}
            </a>
          ))}
        </div>
      </nav>

      <Chapter no="01" label="The Beginning" title={game.beginning.title}>
        <Paragraphs body={game.beginning.body} />
      </Chapter>

      <Chapter no="02" label="Entering the World" title={game.world.title}>
        <Paragraphs body={game.world.body} />
        {game.world.image && <ChapterImage src={game.world.image} caption={game.world.imageCaption} />}
      </Chapter>

      {!revealed ? (
        <SpoilerGate game={game} onReveal={() => setRevealed(true)} />
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0.01 : 0.5 }}>
          <Chapter no="03" label="The Story" title={game.story.title}>
            <Paragraphs body={game.story.body} />
          </Chapter>
          {game.story.quote && (
            <div className="border-t border-line py-8">
              <PullQuote>{game.story.quote}</PullQuote>
            </div>
          )}
        </motion.div>
      )}

      {game.characters.length > 0 && (
        <Chapter no="04" label="The Characters" title="People Worth Remembering">
          <div>
            {game.characters.map((c, i) => (
              <Reveal key={c.name} delay={Math.min(i * 0.04, 0.12)}>
                <div className="border-t border-line py-6 first:border-t-0 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium text-ivory">{c.name}</h3>
                    <span className="eyebrow">{c.role}</span>
                  </div>
                  <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.8] text-grey">{c.note}</p>
                </div>
              </Reveal>
            ))}
            <button onClick={() => navigate("characters")} className="link-arrow mt-4">
              Meet them in the Character Archive <ArrowRight size={13} />
            </button>
          </div>
        </Chapter>
      )}

      {revealed && game.moments.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0.01 : 0.5 }}>
          <Chapter no="05" label="Unforgettable Moments" title="Scenes That Stayed">
            <ol>
              {game.moments.map((m, i) => (
                <Reveal key={m.title} delay={Math.min(i * 0.04, 0.12)}>
                  <li className="grid gap-4 border-t border-line py-7 first:border-t-0 first:pt-0 md:grid-cols-[48px_1fr] lg:grid-cols-[48px_1fr_240px]">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-amber">
                      M.{String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[22px] font-medium leading-tight text-ivory">
                        {m.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[15px] leading-[1.8] text-grey">{m.text}</p>
                    </div>
                    {m.image && (
                      <div className="overflow-hidden border border-line md:col-start-2 lg:col-start-3">
                        <img
                          src={m.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover"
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

      {revealed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0.01 : 0.5 }}>
          <Chapter no="06" label="The Ending" title={game.ending.title}>
            <Paragraphs body={game.ending.body} />
          </Chapter>
        </motion.div>
      )}

      <section id="chapter-07" className="scroll-mt-28 border-t border-line py-14 md:py-20">
        <div className="shell">
          <Reveal>
            <div className="border border-line bg-charcoal p-7 md:p-11">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">Chapter 07 — My Perspective</p>
                <Feather size={16} className="text-faint" aria-hidden />
              </div>
              <div className="mt-8 grid gap-10 lg:grid-cols-2">
                <p className="font-display text-3xl font-light italic leading-[1.3] text-ivory md:text-[36px]">
                  “{game.perspective.quote}”
                </p>
                <div>
                  {game.perspective.body.map((p, i) => (
                    <p key={i} className={`chapter-body ${i > 0 ? "mt-5" : ""}`}>{p}</p>
                  ))}
                </div>
              </div>
              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
                <div>
                  <dt className="meta">Personal Score</dt>
                  <dd className="mt-2"><RatingMark rating={game.rating} size="lg" /></dd>
                </div>
                <div>
                  <dt className="meta">Status</dt>
                  <dd className="mt-3"><StatusMark status={game.status} /></dd>
                </div>
                <div>
                  <dt className="meta">Mood</dt>
                  <dd className="mt-3 font-display text-[15px] italic text-ivory/85">{game.mood}</dd>
                </div>
                <div>
                  <dt className="meta">Filed</dt>
                  <dd className="mt-3 font-display text-[15px] italic text-ivory/85">
                    Story Nº {game.index} — {game.year}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="shell flex justify-start py-6">
        <button onClick={() => navigate("story", previous.slug)} className="group inline-flex items-center gap-3 border border-line px-4 py-3 text-left transition-colors hover:border-amber/50" aria-label={`Previous story: ${previous.title}`}>
          <ArrowLeft size={14} className="text-amber transition-transform group-hover:-translate-x-1" />
          <span><span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-faint">Previous story</span><span className="mt-0.5 block font-display text-sm text-ivory group-hover:text-amber">{previous.title}</span></span>
        </button>
      </div>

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
          className="absolute inset-0 h-full w-full object-cover object-top opacity-30 transition-all duration-1000 group-hover:scale-[1.03] group-hover:opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/75 to-obsidian/30" aria-hidden />
        <div className="shell relative py-20 md:py-24">
          <p className="eyebrow">Next Story — Nº {next.index}</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.05] text-ivory transition-colors group-hover:text-amber sm:text-5xl md:text-6xl">
            {next.title}
          </h2>
          <p className="mt-4 max-w-md font-display text-base font-light italic text-ivory/70">
            “{next.tagline}”
          </p>
          <span className="mt-8 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory">
            Continue the archive
            <span className="flex h-10 w-10 items-center justify-center border border-ivory/30 transition-all duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-obsidian">
              <ArrowUpRight size={15} />
            </span>
          </span>
        </div>
      </section>
    </div>
  );
}
