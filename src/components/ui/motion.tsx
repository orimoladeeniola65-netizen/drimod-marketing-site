"use client";

import { MotionConfig, animate, motion, useInView, type Variants } from "framer-motion";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { EASE } from "@/lib/motion";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
/**
 * The OS reduced-motion setting, read so that the server render and the first
 * client render agree (server snapshot: false), then updated after hydration.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(REDUCE_QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "ul" | "header";
  /** true for above-the-fold content: animate on load instead of on scroll */
  onLoad?: boolean;
};

/** Block fade + lift. One reveal style for the whole page. */
export function Reveal({ children, delay = 0, y = 32, className, as = "div", onLoad }: RevealProps) {
  const M = motion[as];
  const trigger = onLoad
    ? { animate: { opacity: 1, y: 0 } }
    : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -12% 0px" } };
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      {...trigger}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

const lineContainer: Variants = { hidden: {}, show: {} };
const line: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 0.9, ease: EASE, delay: i } }),
};

/**
 * Headline lines rise out of masks. `lines` must join back to the exact copy:
 * each line keeps its own trailing space, so text content is unchanged.
 */
export function LineReveal({
  lines,
  delay = 0,
  stagger = 0.07,
  onLoad,
  emphasisFrom,
}: {
  lines: ReactNode[];
  delay?: number;
  stagger?: number;
  onLoad?: boolean;
  /** index of the first line rendered as <em> (styling hook only) */
  emphasisFrom?: number;
}) {
  const trigger = onLoad
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <motion.span variants={lineContainer} initial="hidden" {...trigger} style={{ display: "block" }}>
      {lines.map((l, i) => {
        const inner = emphasisFrom !== undefined && i >= emphasisFrom ? <em>{l}</em> : l;
        return (
          <span
            key={i}
            style={{ display: "block", overflow: "hidden", paddingBottom: "0.08em", marginBottom: "-0.08em" }}
          >
            <motion.span style={{ display: "block" }} variants={line} custom={delay + i * stagger}>
              {inner}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}

/**
 * Words rise one by one out of masks (on load). The text content is unchanged:
 * each word keeps the space after it. Reduced motion: MotionConfig skips the
 * movement, so the words simply appear.
 */
export function WordReveal({ text, delay = 0, stagger = 0.06 }: { text: string; delay?: number; stagger?: number }) {
  const words = text.split(" ");
  return (
    <motion.span variants={lineContainer} initial="hidden" animate="show">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span
            style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.1em", marginBottom: "-0.1em" }}
          >
            <motion.span style={{ display: "inline-block" }} variants={line} custom={delay + i * stagger}>
              {w}
            </motion.span>
          </span>
          {/* the space sits outside the mask, where it can't collapse */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}

/**
 * Marks its element with data-inview once it scrolls into view, so plain CSS
 * keyframes can start then (e.g. chart bars growing). Fires once.
 */
export function InView({
  children,
  className,
  amount = 0.35,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  role?: string;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount });
  return (
    <div ref={ref} className={className} data-inview={seen ? "" : undefined} {...rest}>
      {children}
    </div>
  );
}

/**
 * A naira figure that counts up smoothly from 0 when it scrolls into view.
 * The final value is laid underneath (invisible) to reserve its width, and the
 * live number is right-aligned on top, so nothing around it shifts while it
 * counts. Reduced motion: shows the final value straight away.
 */
export function CountUp({ to, prefix = "₦", className }: { to: number; prefix?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = usePrefersReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce || !seen) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v / 50) * 50) });
    return () => c.stop();
  }, [seen, reduce, to]);

  const fmt = (v: number) => prefix + v.toLocaleString("en-NG");
  const shown = reduce ? to : n;
  return (
    <b ref={ref} className={className} style={{ display: "inline-grid", justifyItems: "end" }}>
      <span style={{ gridArea: "1 / 1", visibility: "hidden" }} aria-hidden="true">
        {fmt(to)}
      </span>
      <span style={{ gridArea: "1 / 1", fontVariantNumeric: "tabular-nums" }}>{fmt(shown)}</span>
    </b>
  );
}
