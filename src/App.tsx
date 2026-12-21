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

  const word = "SS AFTERPLAY".split("");

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-abyss"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onClick={done}
      role="button"
      aria-label="Enter SS AFTERPLAY"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-16 w-16 items-center justify-center border border-ivory/30"
      >
        <span className="font-display text-[26px] font-semibold text-ivory">SS</span>
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="absolute -bottom-[4px] -right-[4px] h-[8px] w-[8px] bg-amber"
          aria-hidden
        />
      </motion.div>

      <h1 className="mt-8 flex overflow-hidden font-display text-3xl font-medium tracking-[0.14em] text-ivory sm:text-4xl" aria-label="SS AFTERPLAY">
        {word.map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ delay: 0.35 + i * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mt-4 font-mono text-[9px] uppercase tracking-[0.42em] text-grey"
      >
        A Personal Gaming Archive
      </motion.p>

      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.4, duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        className="mt-10 h-px w-44 origin-left bg-amber/70"
        aria-hidden
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 font-mono text-[8.5px] uppercase tracking-[0.3em] text-faint"
      >
        Click anywhere to enter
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
