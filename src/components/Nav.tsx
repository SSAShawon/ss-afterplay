import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, Waves, X } from "lucide-react";
import { useSitePreferences } from "../lib/sitePreferences";
import { NAV_LINKS, useNav, type PageName } from "../lib/nav";
import { BrandMark } from "./ui";

export default function Nav() {
  const { route, navigate } = useNav();
  const { theme, reduceMotion, toggleTheme, toggleMotion } = useSitePreferences();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open ]);

  const isActive = (page: PageName) =>
    route.page === page || (page === "stories" && route.page === "story");

  return (
    <>
      <motion.header
        initial={reduceMotion ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.9, delay: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-obsidian/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1600px] items-center justify-between px-5 md:h-[76px] md:px-10">
          <BrandMark />

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`group relative flex items-center gap-2 py-2 font-mono text-[10.5px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                  isActive(link.page) ? "text-ivory" : "text-grey hover:text-ivory"
                }`}
                aria-current={isActive(link.page) ? "page" : undefined}
              >
                <span
                  className={`h-[5px] w-[5px] rounded-full bg-amber transition-all duration-300 ${
                    isActive(link.page) ? "opacity-100 scale-100" : "opacity-0 scale-50 group-hover:opacity-60"
                  }`}
                  aria-hidden
                />
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.3em] text-faint xl:block">
              Vol. 01 — MMXXVI
            </span>
            <div className="hidden items-center gap-1 sm:flex" aria-label="Display preferences">
              <button type="button" onClick={toggleTheme} title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} className="flex h-9 w-9 items-center justify-center border border-line text-grey transition-colors hover:border-amber hover:text-amber">
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button type="button" onClick={toggleMotion} title={reduceMotion ? "Enable motion" : "Reduce motion"} aria-label={reduceMotion ? "Enable motion" : "Reduce motion"} aria-pressed={reduceMotion} className={`flex h-9 w-9 items-center justify-center border transition-colors hover:border-amber hover:text-amber ${reduceMotion ? "border-amber text-amber" : "border-line text-grey"}`}>
                <Waves size={15} />
              </button>
            </div>
            <button
              className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={17} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[80] flex flex-col bg-abyss"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex h-[68px] items-center justify-between px-5 md:h-[76px] md:px-10">
              <BrandMark />
              <button
                className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-amber"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X size={17} strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center px-6 md:px-12" aria-label="Mobile">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.page}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.08 + i * 0.06, duration: reduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => navigate(link.page)}
                  aria-current={isActive(link.page) ? "page" : undefined}
                  className="group flex items-baseline gap-4 border-b border-line/70 py-4 text-left last:border-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
                >
                  <span className="font-mono text-[10px] tracking-[0.3em] text-amber">
                    {link.index}
                  </span>
                  <span
                    className={`font-display text-4xl font-medium tracking-tight transition-colors duration-300 sm:text-5xl ${
                      isActive(link.page) ? "text-amber" : "text-ivory group-hover:text-amber"
                    }`}
                  >
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex gap-3 px-6 pb-5 md:px-12" aria-label="Display preferences">
              <button type="button" onClick={toggleTheme} className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-grey hover:border-amber hover:text-amber">
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}{theme === "dark" ? "Light theme" : "Dark theme"}
              </button>
              <button type="button" onClick={toggleMotion} aria-pressed={reduceMotion} className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-grey hover:border-amber hover:text-amber">
                <Waves size={14} />{reduceMotion ? "Motion reduced" : "Reduce motion"}
              </button>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="px-6 pb-10 font-display text-lg italic text-grey md:px-12"
            >
              “The game may end. <span className="text-amber">The experience never does.</span>”
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
