import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { useSitePreferences } from "../lib/sitePreferences";
import { NAV_LINKS, useNav, type PageName } from "../lib/nav";
import { BrandMark } from "./ui";

export default function Nav() {
  const { route, navigate } = useNav();
  const { reduceMotion, toggleMotion } = useSitePreferences();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [route]);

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
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (page: PageName) =>
    route.page === page || (page === "stories" && route.page === "story");

  const shortLabel = (label: string) => label.replace(/^The /, "");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-obsidian/90 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-obsidian/75 to-transparent"
        }`}
      >
        <div className="shell flex h-[68px] items-center justify-between md:h-[76px]">
          <BrandMark />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.page);
              return (
                <button
                  key={link.page}
                  onClick={() => navigate(link.page)}
                  className={`relative py-2 text-[13px] font-medium transition-colors duration-300 ${
                    active ? "text-ivory" : "text-grey hover:text-ivory"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {shortLabel(link.label)}
                  <span
                    className={`absolute inset-x-0 -bottom-[2px] h-[2px] bg-amber transition-all duration-300 ${
                      active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                    aria-hidden
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleMotion}
              title={reduceMotion ? "Enable motion" : "Reduce motion"}
              aria-label={reduceMotion ? "Enable motion" : "Reduce motion"}
              aria-pressed={reduceMotion}
              className={`hidden h-9 w-9 items-center justify-center border transition-colors sm:flex ${
                reduceMotion ? "border-amber/60 text-amber" : "border-line text-faint hover:border-amber/60 hover:text-amber"
              }`}
            >
              <Sparkles size={14} />
            </button>
            <button
              className="flex h-10 w-10 items-center justify-center border border-line text-ivory transition-colors hover:border-amber hover:text-amber lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={17} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
            className="fixed inset-0 z-[80] flex flex-col bg-obsidian"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="shell flex h-[68px] items-center justify-between md:h-[76px]">
              <BrandMark />
              <button
                className="flex h-10 w-10 items-center justify-center border border-line text-ivory transition-colors hover:border-amber hover:text-amber"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X size={17} strokeWidth={1.75} />
              </button>
            </div>

            <nav className="shell flex flex-1 flex-col justify-center" aria-label="Mobile">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.page}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.04 + i * 0.04, duration: reduceMotion ? 0.01 : 0.4 }}
                  onClick={() => navigate(link.page)}
                  aria-current={isActive(link.page) ? "page" : undefined}
                  className="flex items-baseline gap-5 border-b border-line py-4 text-left last:border-none"
                >
                  <span className="font-mono text-[10px] tracking-[0.14em] text-faint">{link.index}</span>
                  <span
                    className={`font-display text-3xl font-medium transition-colors sm:text-4xl ${
                      isActive(link.page) ? "text-amber" : "text-ivory"
                    }`}
                  >
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="shell flex items-center justify-between gap-4 pb-8 pt-4">
              <button
                type="button"
                onClick={toggleMotion}
                aria-pressed={reduceMotion}
                className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-grey hover:border-amber hover:text-amber"
              >
                <Sparkles size={13} />{reduceMotion ? "Motion reduced" : "Reduce motion"}
              </button>
              <p className="hidden font-display text-base italic text-grey sm:block">
                The game may end. <span className="text-amber">The experience never does.</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
