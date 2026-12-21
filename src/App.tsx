import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NavigationContext, readRouteFromLocation, routeUrl, type PageName, type Route } from "./lib/nav";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Stories from "./pages/Stories";
import StoryPage from "./pages/StoryPage";
import Characters from "./pages/Characters";
import Memories from "./pages/Memories";
import Journal from "./pages/Journal";
import About from "./pages/About";
import Admin from "./pages/Admin";
import { useArchiveGames } from "./lib/archiveGames";
import { useSitePreferences } from "./lib/sitePreferences";

/* ---------------- Cinematic opening portal ---------------- */
function Intro({ done }: { done: () => void }) {
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;
  const [entering, setEntering] = useState(false);

  const enterExperience = useCallback(() => {
    if (entering) return;
    setEntering(true);
    window.setTimeout(done, reduce ? 0 : 950);
  }, [done, entering, reduce]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const finishIntro = window.setTimeout(enterExperience, reduce ? 900 : 4900);
    return () => {
      window.clearTimeout(finishIntro);
      document.body.style.overflow = "";
    };
  }, [enterExperience, reduce]);

  const letters = "SS AFTERPLAY".split("");

  return (
    <motion.section
      className={`opening-portal fixed inset-0 z-[100] flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-obsidian px-6 text-center ${entering ? "is-entering" : "portal-active"}`}
      role="dialog"
      aria-modal="true"
      aria-label="SS Afterplay opening portal"
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85, ease: [0.65, 0, 0.18, 1] }}
    >
      <div className="portal-frame portal-frame-top" aria-hidden />
      <div className="portal-frame portal-frame-bottom" aria-hidden />
      <div className="portal-amber-core" aria-hidden />
      <div className="portal-light-streak" aria-hidden />
      <div className="portal-vignette" aria-hidden />
      <div className="portal-aperture" aria-hidden />

      <div className="portal-content relative z-10 flex w-full max-w-2xl flex-col items-center px-2">
        <div className="portal-monogram relative mb-7 sm:mb-8" aria-hidden="true">
          <div className="absolute inset-0 scale-125 rounded-full bg-amber/15 blur-2xl" />
          <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative h-24 w-24 drop-shadow-[0_0_26px_rgba(217,154,84,0.22)] sm:h-28 sm:w-28 md:h-32 md:w-32">
            <defs>
              <linearGradient id="portalGold" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EAE6DE" stopOpacity=".92" /><stop offset=".5" stopColor="#D99A54" /><stop offset="1" stopColor="#EAE6DE" stopOpacity=".82" />
              </linearGradient>
              <linearGradient id="portalSheen" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#EAE6DE" stopOpacity="0" /><stop offset=".5" stopColor="#D99A54" stopOpacity=".65" /><stop offset="1" stopColor="#EAE6DE" stopOpacity="0" />
              </linearGradient>
              <clipPath id="portalClip"><circle cx="60" cy="60" r="52" /></clipPath>
            </defs>
            <circle className="portal-ring" cx="60" cy="60" r="52" stroke="#D99A54" strokeOpacity=".45" strokeWidth=".75" />
            <circle className="portal-ring portal-ring-inner" cx="60" cy="60" r="46" stroke="#EAE6DE" strokeOpacity=".16" strokeWidth=".5" />
            <path className="portal-stroke" d="M54 33C37 33 29 42 29 50c0 11 27 9 27 21 0 9-9 16-24 16" stroke="url(#portalGold)" strokeWidth="4" strokeLinecap="round" />
            <path className="portal-stroke portal-stroke-second" d="M88 33C73 33 64 41 64 49c0 12 27 10 27 21 0 8-9 17-25 17" stroke="url(#portalGold)" strokeWidth="4" strokeLinecap="round" />
            <line x1="60" y1="22" x2="60" y2="98" stroke="#D99A54" strokeOpacity=".25" strokeWidth=".5" />
            <g clipPath="url(#portalClip)"><rect className="portal-sheen" x="0" y="0" width="38" height="120" fill="url(#portalSheen)" /></g>
          </svg>
        </div>

        <h1 className="portal-wordmark font-display text-[1.45rem] font-normal uppercase leading-none text-ivory sm:text-4xl md:text-[2.75rem]" aria-label="SS Afterplay">
          {letters.map((letter, index) => (
            <span className="portal-char-mask" key={`${letter}-${index}`}>
              <span className="portal-char" style={{ animationDelay: `${2.15 + index * 0.052}s` }}>{letter === " " ? "\u00a0" : letter}</span>
            </span>
          ))}
        </h1>
        <div className="portal-divider my-5 h-px bg-gradient-to-r from-transparent via-amber to-transparent sm:my-6" aria-hidden />
        <p className="portal-tagline max-w-lg font-display text-lg italic leading-relaxed tracking-wide text-ivory/85 sm:text-2xl">
          The game may end. The experience never does.
        </p>
      </div>
    </motion.section>
  );
}

/* ---------------- App shell ---------------- */
export default function App() {
  const [route, setRoute] = useState<Route>(readRouteFromLocation);
  const [intro, setIntro] = useState(() => readRouteFromLocation().page !== "admin");
  const { games } = useArchiveGames();
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;

  const navigate = useCallback((page: PageName, slug?: string) => {
    const next = { page, slug };
    const nextUrl = routeUrl(page, slug);
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState({}, "", nextUrl);
    }
    setRoute(next);
  }, []);

  useEffect(() => {
    const syncRoute = () => setRoute(readRouteFromLocation());
    window.addEventListener("popstate", syncRoute);
    return () => window.removeEventListener("popstate", syncRoute);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    const game = route.page === "story" ? games.find((entry) => entry.slug === route.slug) : undefined;
    const pageNames: Partial<Record<PageName, string>> = {
      home: "A Personal Gaming Archive",
      collection: "The Collection",
      stories: "Stories",
      characters: "Characters",
      memories: "Memories",
      journal: "Journal",
      about: "About the Archive",
      admin: "Admin — Manage Archive",
    };
    document.title = `${game ? game.title : pageNames[route.page] ?? "Archive"} — SS AFTERPLAY`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = game
        ? `${game.title}: ${game.tagline} Read its story in the SS AFTERPLAY gaming archive.`
        : "SS AFTERPLAY — a personal gaming archive. Worlds explored, stories lived, characters remembered. The game may end. The experience never does.";
    }
  }, [route, games]);

  const nav = useMemo(() => ({ route, navigate }), [route, navigate]);
  const pageKey = route.page === "story" ? `story-${route.slug}` : route.page;

  const renderPage = () => {
    switch (route.page) {
      case "collection": return <Collection />;
      case "stories": return <Stories />;
      case "story": return <StoryPage key={route.slug} slug={route.slug} />;
      case "characters": return <Characters />;
      case "memories": return <Memories />;
      case "journal": return <Journal />;
      case "about": return <About />;
      case "admin": return <Admin />;
      default: return <Home />;
    }
  };

  return (
    <NavigationContext.Provider value={nav}>
      <div className="min-h-screen bg-obsidian text-ivory">
        {route.page === "admin" ? <Admin /> : <>
        <AnimatePresence>{intro && <Intro done={() => setIntro(false)} />}</AnimatePresence>
        <div className={intro ? "invisible" : "visible"}>
          {!intro && <a href="#main-content" className="skip-link">Skip to content</a>}
          <div className="grain" aria-hidden />
          <Nav />
          <AnimatePresence mode="wait">
            <motion.main
              id="main-content"
              key={pageKey}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -10 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderPage()}
            </motion.main>
          </AnimatePresence>
          <Footer />
        </div>
        </>}
      </div>
    </NavigationContext.Provider>
  );
}
