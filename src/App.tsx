import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NavigationContext, type PageName, type Route } from "./lib/nav";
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

/* ---------------- Cinematic opening ---------------- */
function Intro({ done }: { done: () => void }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = setTimeout(done, reduce ? 500 : 2100);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [done, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080809] px-6"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pointer-events-none absolute inset-5 border border-ivory/[0.09] md:inset-8" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(217,154,84,0.10),transparent_42%)]" aria-hidden />
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[520px] flex-col items-center"
      >
        <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.42em] text-amber/80 sm:text-[10px]">
          An archive of worlds lived
        </p>
        <img
          src="/images/brand/ss-afterplay-lockup.jpg"
          alt="SS Afterplay — The game may end. The experience never does."
          className="w-full max-w-[460px] mix-blend-screen"
        />
        <p className="mt-3 text-center font-display text-base italic tracking-wide text-ivory/70 sm:text-lg">
          The game may end. The experience never does.
        </p>
        <motion.button
          onClick={done}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="group mt-10 inline-flex items-center gap-4 border border-amber/60 px-8 py-4 font-mono text-[10px] uppercase tracking-[0.28em] text-ivory transition-all duration-300 hover:bg-amber hover:text-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
        >
          Enter the archive
          <span className="text-amber transition-transform group-hover:translate-x-1 group-hover:text-obsidian" aria-hidden>→</span>
        </motion.button>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 font-mono text-[8px] uppercase tracking-[0.3em] text-faint"
      >
        Press anywhere to continue · SS Afterplay · Vol. 01
      </motion.p>
    </motion.div>
  );
}

/* ---------------- App shell ---------------- */
export default function App() {
  const [route, setRoute] = useState<Route>({ page: "home" });
  const [intro, setIntro] = useState(true);
  const reduce = useReducedMotion();

  const navigate = useCallback((page: PageName, slug?: string) => {
    setRoute({ page, slug });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [route]);

  const nav = useMemo(() => ({ route, navigate }), [route, navigate]);

  const pageKey = route.page === "story" ? `story-${route.slug}` : route.page;

  const renderPage = () => {
    switch (route.page) {
      case "collection":
        return <Collection />;
      case "stories":
        return <Stories />;
      case "story":
        return <StoryPage key={route.slug} slug={route.slug} />;
      case "characters":
        return <Characters />;
      case "memories":
        return <Memories />;
      case "journal":
        return <Journal />;
      case "about":
        return <About />;
      default:
        return <Home />;
    }
  };

  return (
    <NavigationContext.Provider value={nav}>
      <div className="min-h-screen bg-obsidian text-ivory">
        <AnimatePresence>{intro && <Intro done={() => setIntro(false)} />}</AnimatePresence>

        <div className="grain" aria-hidden />
        <Nav />

        <AnimatePresence mode="wait">
          <motion.main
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
    </NavigationContext.Provider>
  );
}
