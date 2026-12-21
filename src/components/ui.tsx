import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { statusColor, type Status } from "../data/games";
import { useNav } from "../lib/nav";
import { useSitePreferences } from "../lib/sitePreferences";

/* ---------------- Reveal on scroll ---------------- */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const systemReduceMotion = useReducedMotion();
  const { reduceMotion: userReduceMotion } = useSitePreferences();
  const reduce = systemReduceMotion || userReduceMotion;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Mono kicker label ---------------- */
export function Kicker({
  children,
  className = "",
  align = "left",
}: {
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${className}`}
    >
      <span className="h-px w-8 bg-amber/80 shrink-0" aria-hidden />
      <span className="font-mono text-[10px] md:text-[11px] font-medium uppercase tracking-[0.32em] text-amber">
        {children}
      </span>
      {align === "center" && <span className="h-px w-8 bg-amber/80 shrink-0" aria-hidden />}
    </div>
  );
}

/* ---------------- Brand mark ---------------- */
export function BrandMark({ compact = false }: { compact?: boolean }) {
  const { navigate } = useNav();
  return (
    <button
      onClick={() => navigate("home")}
      className="group flex items-center gap-3 text-left"
      aria-label="SS AFTERPLAY — home"
    >
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-ivory/25 transition-colors duration-500 group-hover:border-amber">
        <img src="/images/brand/ss-monogram.jpg" alt="" className="h-full w-full object-cover" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-[15px] font-semibold tracking-[0.08em] text-ivory">
            SS&nbsp;AFTERPLAY
          </span>
          <span className="mt-1 block font-mono text-[8.5px] uppercase tracking-[0.34em] text-grey">
            A Personal Gaming Archive
          </span>
        </span>
      )}
    </button>
  );
}

/* ---------------- Status indicator ---------------- */
export function StatusMark({ status, withLabel = true }: { status: Status; withLabel?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`h-[6px] w-[6px] rounded-full shrink-0 ${status === "Currently Playing" ? "animate-soft-pulse" : ""}`}
        style={{ backgroundColor: statusColor[status] }}
        aria-hidden
      />
      {withLabel && (
        <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-grey">
          {status}
        </span>
      )}
    </span>
  );
}

/* ---------------- Personal rating ---------------- */
export function RatingMark({ rating, size = "md" }: { rating?: number; size?: "md" | "lg" }) {
  if (rating === undefined) {
    return (
      <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-faint">
        Unrated
      </span>
    );
  }
  return (
    <span className="inline-flex items-baseline gap-1">
      <span
        className={`font-display font-medium text-amber ${size === "lg" ? "text-4xl" : "text-lg"}`}
      >
        {rating.toFixed(1)}
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">/ 10</span>
    </span>
  );
}

/* ---------------- Sub-page header ---------------- */
export function PageHeader({
  index,
  kicker,
  title,
  intro,
  children,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative mx-auto w-full max-w-[1500px] px-5 pt-32 md:px-10 md:pt-40">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b border-line pb-8 md:pb-10">
          <div className="max-w-3xl">
            <Kicker>
              {index} — {kicker}
            </Kicker>
            <h1 className="mt-5 font-display text-[13vw] font-medium leading-[0.95] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-[86px]">
              {title}
            </h1>
            {intro && (
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-grey md:text-base">
                {intro}
              </p>
            )}
          </div>
          {children && <div className="hidden shrink-0 md:block">{children}</div>}
        </div>
      </Reveal>
    </header>
  );
}
