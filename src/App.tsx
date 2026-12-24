import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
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

/* ---------------- App shell ---------------- */
export default function App() {
  const [route, setRoute] = useState<Route>(readRouteFromLocation);
  const { games } = useArchiveGames();
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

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

  if (route.page === "admin") {
    return (
      <NavigationContext.Provider value={nav}>
        <Admin />
      </NavigationContext.Provider>
    );
  }

  return (
    <NavigationContext.Provider value={nav}>
      <div className="min-h-screen bg-obsidian text-ivory">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <motion.div
          className="fixed inset-x-0 top-0 z-[75] h-[2px] origin-left bg-amber/80"
          style={{ scaleX: progress }}
          aria-hidden
        />
        <Nav />
        <AnimatePresence mode="wait">
          <motion.main
            id="main-content"
            key={pageKey}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6 }}
            transition={{ duration: reduce ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </NavigationContext.Provider>
  );
}
