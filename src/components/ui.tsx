import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { statusColor, type Status } from "../data/games";
import { useNav } from "../lib/nav";
import { useSitePreferences } from "../lib/sitePreferences";

/* ---------------- Reveal on scroll ---------------- */
export function Reveal({
  children,
  delay = 0,
  y = 18,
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
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduce ? 0.01 : 0.65, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Section eyebrow ---------------- */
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
    <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${className}`}>
      <span className="h-px w-6 bg-amber/70 shrink-0" aria-hidden />
      <span className="eyebrow">{children}</span>
      {align === "center" && <span className="h-px w-6 bg-amber/70 shrink-0" aria-hidden />}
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
      <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-line transition-colors duration-300 group-hover:border-amber">
        <img src="/images/brand/ss-monogram.jpg" alt="" className="h-full w-full object-cover" />
      </span>
      {!compact && (
        <span className="font-display text-[17px] font-medium tracking-[0.06em] text-ivory transition-colors duration-300 group-hover:text-amber">
          SS AFTERPLAY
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
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-grey">
          {status}
        </span>
      )}
    </span>
  );
}

/* ---------------- Personal rating ---------------- */
export function RatingMark({ rating, size = "md" }: { rating?: number; size?: "md" | "lg" }) {
  if (rating === undefined) {
    return <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">Unrated</span>;
  }
  return (
    <span className="inline-flex items-baseline gap-1">
      <span className={`font-display font-medium text-amber ${size === "lg" ? "text-4xl" : "text-lg"}`}>
        {rating.toFixed(1)}
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-faint">/ 10</span>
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
    <header className="shell pt-28 md:pt-36">
      <Reveal>
        <div className="flex flex-col gap-6 border-b border-line pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <Kicker>{index} — {kicker}</Kicker>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.03] tracking-[-0.02em] text-ivory sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-grey md:text-base">
                {intro}
              </p>
            )}
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </Reveal>
    </header>
  );
}
